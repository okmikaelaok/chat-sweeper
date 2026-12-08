globalThis.settle = async () => {
  await null;
  await new Promise((resolve) => {
    const channel = new MessageChannel();
    channel.port1.onmessage = () => resolve();
    channel.port2.postMessage(null);
  });
};

globalThis.click = async (element) => {
  element.click();
  await settle();
};

globalThis.fireChange = async (field, value) => {
  const { set } = Object.getOwnPropertyDescriptor(
    Object.getPrototypeOf(field),
    "value",
  );
  set.call(field, value);
  field.dispatchEvent(new Event("input", { bubbles: true }));
  field.dispatchEvent(new Event("change", { bubbles: true }));
  await settle();
};

globalThis.fireCheck = async (field, checked) => {
  for (
    let i = 0;
    i < 2 && (field.checked !== checked || field.indeterminate);
    i++
  )
    await click(field);
};
