export async function render(parentSelector, content) {
  const element = await content;
  console.log(element);
  const parent = document.querySelector(parentSelector);
  
  if (!parent) return;
  
  // очищаем и вставляем
  parent.replaceChildren(element);
}