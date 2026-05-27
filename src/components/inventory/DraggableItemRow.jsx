import { useDraggable } from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";

import { formatCoins } from "../../utils/coins";
import { useFormatWeight } from "../../contexts/PartyConfigContext";

export function DraggableItemRow({
  item,
  charId,
  containerId,
  index,
  itemsLength,
  onMoveUp,
  onMoveDown,
  onItemClick,
}) {
  const formatPartyWeight = useFormatWeight();

  const { attributes, listeners, setNodeRef, transform, isDragging } =
    useDraggable({
      id: item.id,
      data: { itemId: item.id, charId, containerId, item },
    });

  const style = transform
    ? { transform: CSS.Translate.toString(transform) }
    : undefined;

  return (
    <div
      ref={setNodeRef}
      style={style}
      className={`group flex items-center bg-gray-600 rounded-md shadow-sm transition-all duration-200 hover:bg-gray-500 ${
        isDragging ? "opacity-40 z-10" : ""
      }`}
    >
      <button
        type="button"
        {...listeners}
        {...attributes}
        onClick={(e) => e.stopPropagation()}
        className="flex-shrink-0 px-1.5 py-2 text-gray-400 opacity-0 group-hover:opacity-60 cursor-grab active:cursor-grabbing touch-none border-r border-gray-500"
        title="Drag to transfer"
        aria-label="Drag to transfer item"
      >
        ⠿
      </button>
      <div className="flex flex-col border-r border-gray-500">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onMoveUp();
          }}
          disabled={index === 0}
          className={`px-1 py-0.5 text-xs ${
            index === 0
              ? "text-gray-500 cursor-not-allowed"
              : "text-gray-300 hover:text-white hover:bg-gray-500"
          }`}
          title="Move up"
        >
          ▲
        </button>
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onMoveDown();
          }}
          disabled={index === itemsLength - 1}
          className={`px-1 py-0.5 text-xs ${
            index === itemsLength - 1
              ? "text-gray-500 cursor-not-allowed"
              : "text-gray-300 hover:text-white hover:bg-gray-500"
          }`}
          title="Move down"
        >
          ▼
        </button>
      </div>
      <div
        onClick={(e) => {
          e.stopPropagation();
          onItemClick();
        }}
        className="flex-1 flex justify-between items-center px-3 py-2 cursor-pointer"
      >
        <span
          className={`text-base ${
            item.isUnidentified
              ? "text-purple-300"
              : item.itemType === "coins"
                ? "text-yellow-300"
                : item.itemType === "treasure"
                  ? "text-emerald-300"
                  : "text-white"
          }`}
        >
          {item.isUnidentified && <span className="mr-1">?</span>}
          {item.itemType === "treasure" && <span className="mr-1">*</span>}
          {item.itemType === "coins" && item.coins
            ? `$ ${formatCoins(item.coins)}`
            : item.name}
        </span>
        <span className="text-yellow-200 text-sm font-medium">
          {formatPartyWeight(item.weight)}
        </span>
      </div>
    </div>
  );
}