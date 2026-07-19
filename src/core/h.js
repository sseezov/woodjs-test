import {
  registerChange,
  registerClick,
  registerContextMenu,
  registerMouseEnter,
  registerMouseLeave,
  registerSubmit,
} from './handlers';

const escape = (str) => String(str).replace(/[&<>"]/g, (char) => `&#${char.charCodeAt(0)};`);

const setProps = (props) => {
  const listeners = [
    { name: 'onClick', registrator: registerClick },
    { name: 'onSubmit', registrator: registerSubmit },
    { name: 'onChange', registrator: registerChange },
    { name: 'onMouseEnter', registrator: registerMouseEnter },
    { name: 'onMouseLeave', registrator: registerMouseLeave },
    { name: 'onContextMenu', registrator: registerContextMenu }];

  listeners.forEach((listener) => {
    if (props[listener.name]) {
      const handlerId = listener.registrator(props[listener.name]);
      props[`data-${listener.name}`] = handlerId;
      delete props[listener.name];
    }
  });
};

export function h(tag, props, ...children) {
  console.log('tag', tag);
  console.log('children', children);
  if (tag === 'Fragment') {
    return children.flat().join('');
  }

  if (typeof tag === 'function') {
    return tag({ ...props, children: children.flat() });
  }

  if (!String(children[0]).startsWith('<') && children[0]) {
    children[0] = `${children[0]}`;
  }

  if (props) {
    setProps(props);
  }

  const attrs = props
    ? Object.entries(props)
        .filter(([, value]) => !!value) // убрал пустые классы типа 'class=""'
        .map(([key, value]) => `${key}="${escape(value)}"`)
        .join(' ')
    : '';

  const childrenStr = children.flat().join('');

  return `<${tag} ${attrs}>${childrenStr}</${tag}>`.replace(' >', '>');
}

export const Fragment = 'Fragment';
