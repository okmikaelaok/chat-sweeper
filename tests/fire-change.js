globalThis.fireChange = (field, value) => {
  const { set } = Object.getOwnPropertyDescriptor(
    Object.getPrototypeOf(field),
    "value",
  );
  set.call(field, value);
  field.dispatchEvent(new Event("input", { bubbles: true }));
  field.dispatchEvent(new Event("change", { bubbles: true }));
};

globalThis.fireCheck = (field, checked) => {
  for (
    let i = 0;
    i < 2 && (field.checked !== checked || field.indeterminate);
    i++
  )
    field.click();
};
