
"use client";

import { Input, Select, ListBox, Label } from "@heroui/react";
import { Search, ArrowDownUp } from "lucide-react";

export default function ProjectSearch({
  search,
  onSearchChange,
  sortBy,
  onSortChange,
}) {
  const sortOptions = [
    { id: "newest", label: "Newest First" },
    { id: "budget-high", label: "Highest Budget" },
    { id: "budget-low", label: "Lowest Budget" },
    { id: "deadline", label: "Deadline" },
  ];

  return (
    <div className="grid grid-cols-1 gap-3 sm:grid-cols-[minmax(0,1fr)_220px] sm:items-end">

      {/* Search Input */}
      <div className="min-w-0">
        <Input
          aria-label="Search projects"
          placeholder="Search projects, skills, or clients..."
          value={search}
          onChange={(e) => onSearchChange(e.target.value)}
          startContent={
            <Search size={18} className="shrink-0 text-default-400" />
          }
          className="w-full"
          isClearable
          onClear={() => onSearchChange("")}
          variant="bordered"
          radius="lg"
          classNames={{
            inputWrapper:
              "h-12 min-h-12 border-default-200 bg-content1 shadow-none hover:border-[#635BFF]/50 group-data-[focus=true]:border-[#635BFF]",
            input: "text-sm",
          }}
        />
      </div>

      {/* Sort Select */}
      <div className="w-full">
        <Select
          aria-label="Sort projects"
          className="w-full"
          selectedKey={sortBy}
          onSelectionChange={(key) =>
            onSortChange(key?.toString() || "newest")
          }
          variant="bordered"
          radius="lg"
          classNames={{
            trigger:
              "h-12 min-h-12 border-default-200 bg-content1 shadow-none hover:border-[#635BFF]/50",
            value: "text-sm font-medium text-foreground",
          }}
        >
          <Label className="sr-only">Sort by</Label>

          <Select.Trigger>
            <div className="flex items-center gap-2">
              <ArrowDownUp
                size={16}
                className="shrink-0 text-default-400"
              />
              <Select.Value placeholder="Sort by" />
            </div>

            <Select.Indicator />
          </Select.Trigger>

          <Select.Popover>
            <ListBox>
              {sortOptions.map((option) => (
                <ListBox.Item
                  key={option.id}
                  id={option.id}
                  textValue={option.label}
                >
                  {option.label}
                  <ListBox.ItemIndicator />
                </ListBox.Item>
              ))}
            </ListBox>
          </Select.Popover>
        </Select>
      </div>

    </div>
  );
}
