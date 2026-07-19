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
  // console.log('tag', tag);
  // console.log('children', children);
  if (tag === 'Fragment') {
    const fragment = document.createDocumentFragment();
    const flatChildren = children.flat();
    for (const child of flatChildren) {
      if (typeof child === 'string') {
        fragment.appendChild(document.createTextNode(escape(child)));
      } else if (child instanceof Node) {
        fragment.appendChild(child);
      } else if (child !== null && child !== undefined) {
        fragment.appendChild(document.createTextNode(escape(String(child))));
      }
    }
    return fragment;
  }

  if (typeof tag === 'function') {
    return tag({ ...props, children: children.flat() });
  }

  if (children.length === 1) {
    // console.log(1111, children);
    // children[0] = `${escape(children[0])}`;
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

  const element = document.createElement(tag);

  const flatChildren = children.flat();
  for (const child of flatChildren) {
    if (typeof child === 'string') {
      // текст — экранируем
      element.appendChild(document.createTextNode(escape(child)));
    } else if (child instanceof Node) {
      // DOM-узел — вставляем как есть
      element.appendChild(child);
    } else if (child !== null && child !== undefined) {
      // всё остальное — приводим к строке и экранируем
      element.appendChild(document.createTextNode(escape(String(child))));
    }
  }

  return element;
}

export const Fragment = 'Fragment';
