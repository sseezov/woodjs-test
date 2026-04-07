export function h(tag, props, ...children) {
  if (typeof tag === 'function') {
    return tag({...props, children: children.flat()})
  }

  const attrs = props
    ? Object.entries(props)
        .map(([key, value]) => `${key}="${value}"`)
        .join(' ')
    : ''

  const childrenStr = children.flat().join('')
  console.log('childrenStr', childrenStr);
  console.log(2, `<${tag} ${attrs}>${childrenStr}</${tag}>`.replace(' >', '>'));

  return `<${tag} ${attrs}>${childrenStr}</${tag}>`.replace(' >', '>')
}