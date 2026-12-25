import fs from 'node:fs';
import path from 'node:path';
import { parse } from '@babel/parser';
const join = (parent, child = '') => child.startsWith('/')
    ? child
    : '/' + [parent, child].join('/').split('/').filter(Boolean).join('/');
const componentName = (v) => {
    if (v?.type === 'JSXExpressionContainer')
        return componentName(v.expression);
    if (v?.type === 'Identifier')
        return v.name;
    if (v?.type !== 'JSXElement')
        return '-';
    const child = v.children.find((c) => c.type === 'JSXElement');
    return child ? componentName(child) : v.openingElement.name.name;
};
const pathText = (v) => {
    if (!v)
        return undefined;
    if (v.type === 'StringLiteral')
        return v.value;
    if (v.type === 'JSXExpressionContainer')
        return pathText(v.expression);
    if (v.type === 'TemplateLiteral') {
        return v.quasis
            .map((q, i) => {
            const e = v.expressions[i];
            const name = e?.name ?? e?.property?.name ?? 'value';
            return q.value.raw + (e ? `{${name}}` : '');
        })
            .join('');
    }
    return `{${v.name ?? v.property?.name ?? 'value'}}`;
};
function walk(node, prefix, file, routes) {
    if (!node || typeof node !== 'object')
        return;
    let props;
    // <Route path="..." element={<Page />}>
    if (node.type === 'JSXElement' && node.openingElement.name.name === 'Route') {
        props = {};
        for (const a of node.openingElement.attributes) {
            if (a.type === 'JSXAttribute')
                props[a.name.name] = a.value ?? true;
        }
    }
    // { path: '...', element: <Page /> }
    if (node.type === 'ObjectExpression') {
        const found = {};
        for (const p of node.properties) {
            if (p.key)
                found[p.key.name] = p.value;
        }
        const isRoute = found.element || found.Component || found.children || found.lazy;
        if (isRoute)
            props = found;
    }
    if (props) {
        const own = pathText(props.path);
        if (typeof own === 'string' || props.index) {
            const full = join(prefix, own);
            routes.push({
                path: full,
                component: componentName(props.element ?? props.Component),
                file,
            });
            prefix = full;
        }
    }
    for (const child of Object.values(node)) {
        walk(child, prefix, file, routes);
    }
}
export function listReactRoutes(dir) {
    const routes = [];
    const files = fs.readdirSync(dir, { recursive: true, encoding: 'utf8' });
    for (const file of files) {
        if (!/\.(jsx?|tsx?)$/.test(file) || file.includes('node_modules'))
            continue;
        const code = fs.readFileSync(path.join(dir, file), 'utf8');
        const ast = parse(code, {
            sourceType: 'module',
            plugins: file.endsWith('.ts') ? ['typescript'] : ['typescript', 'jsx'],
        });
        walk(ast.program, '', file, routes);
    }
    return routes;
}
