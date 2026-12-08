export function scrollIntoList(list: HTMLElement, row: HTMLElement) {
  const rowBounds = row.getBoundingClientRect(),
    listBounds = list.getBoundingClientRect();
  if (rowBounds.top >= listBounds.top && rowBounds.bottom <= listBounds.bottom)
    return;
  list.scrollTop +=
    rowBounds.top -
    listBounds.top -
    Math.max(0, (list.clientHeight - rowBounds.height) / 2);
}
