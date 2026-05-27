import { useDroppable } from "@dnd-kit/core";

export function DroppableContainer({
  charId,
  containerId,
  container,
  children,
  className = "",
  ...rest
}) {
  const { setNodeRef, isOver } = useDroppable({
    id: `${charId}::${containerId}`,
    data: { charId, containerId, container },
  });

  return (
    <div
      ref={setNodeRef}
      className={`${className}${
        isOver ? " ring-2 ring-blue-400 bg-gray-700/50" : ""
      }`}
      {...rest}
    >
      {children}
    </div>
  );
}