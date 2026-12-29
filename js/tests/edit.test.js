import {onEdit} from "../src/utils";

test("saves edits without saving a table replacement", async () => {
  let onUpdate;
  const view = {
    on_update(callback) {
      onUpdate = callback;
    },
  };
  const save = jest.fn();
  onEdit(view, 1, save);

  await onUpdate({port_id: 0});
  expect(save).not.toHaveBeenCalled();

  await onUpdate({port_id: 1});
  expect(save).toHaveBeenCalledTimes(1);
});
