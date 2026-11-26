
"use client";

import { useState } from "react";

import {
  Card,
  Button,
  Select,
  ListBox,
  Label,
  Input,
  Checkbox,
} from "@heroui/react";

import {
  SlidersHorizontal,
  RotateCcw,
  Wallet,
  BriefcaseBusiness,
  Clock,
  Layers3,
} from "lucide-react";

export const defaultProjectFilters = {
  category: "all",
  budgetType: [],
  minBudget: "",
  maxBudget: "",
  experienceLevel: [],
  duration: "all",
};

const categories = [
  "Web Development",
  "UI/UX Design",
  "Graphic Design",
  "Content Writing",
  "Digital Marketing",
  "Mobile App Development",
  "Data Science",
  "AI & Machine Learning",
  "Video Editing",
  "E-commerce",
  "Database Development",
  "DevOps & Cloud",
];

const durations = [
  { key: "all", label: "Any duration" },
  { key: "less-than-1-month", label: "Less than 1 month" },
  { key: "1-3-months", label: "1–3 months" },
  { key: "3-6-months", label: "3–6 months" },
  { key: "more-than-6-months", label: "More than 6 months" },
];

const projectTypes = [
  { value: "fixed", label: "Fixed price" },
  { value: "hourly", label: "Hourly" },
];

const experienceLevels = [
  { value: "Entry level", label: "Entry level" },
  { value: "Intermediate", label: "Intermediate" },
  { value: "Expert", label: "Expert" },
];

export default function ProjectFilters({ onApply }) {
  const [filters, setFilters] = useState({
    ...defaultProjectFilters,
    budgetType: [],
    experienceLevel: [],
  });

  const updateFilter = (name, value) => {
    setFilters((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const toggleArrayFilter = (name, value, checked) => {
    setFilters((prev) => ({
      ...prev,
      [name]: checked
        ? [...prev[name], value]
        : prev[name].filter((item) => item !== value),
    }));
  };

  const handleReset = () => {
    const resetFilters = {
      ...defaultProjectFilters,
      budgetType: [],
      experienceLevel: [],
    };

    setFilters(resetFilters);
    onApply(resetFilters);
  };

  const handleApply = () => {
    onApply(filters);
  };

  return (
    <Card
  shadow="none"
  className="w-full rounded-2xl border border-default-200 bg-content1 lg:sticky lg:top-6"
>
      <div className="space-y-6 p-5">

        {/* Header */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex size-9 items-center justify-center rounded-xl bg-[#635BFF]/10">
              <SlidersHorizontal
                size={18}
                className="text-[#635BFF]"
              />
            </div>

            <div>
              <h3 className="text-base font-bold tracking-tight text-foreground">
                Filters
              </h3>
              <p className="text-xs text-default-400">
                Refine your search
              </p>
            </div>
          </div>

          <Button
  size="sm"
  variant="flat"
  onPress={handleReset}
  startContent={<RotateCcw size={14} />}
  className="h-8 min-w-0 rounded-lg bg-[#635BFF]/10 px-3 text-xs font-bold text-[#635BFF] transition-colors hover:bg-[#635BFF]/20"
>
  Reset
</Button>
        </div>

        <div className="h-px bg-default-200" />

        {/* Category */}
        <section className="space-y-3">
          <div className="flex items-center gap-2">
            <Layers3 size={16} className="text-[#635BFF]" />

            <h4 className="text-sm font-bold text-foreground">
              Category
            </h4>
          </div>

          <Select
            fullWidth
            placeholder="All Categories"
            selectedKey={filters.category}
            onSelectionChange={(key) =>
              updateFilter("category", key?.toString() || "all")
            }
          >
            <Label>Category</Label>

            <Select.Trigger>
              <Select.Value />
              <Select.Indicator />
            </Select.Trigger>

            <Select.Popover>
              <ListBox>
                <ListBox.Item id="all" textValue="All Categories">
                  All Categories
                  <ListBox.ItemIndicator />
                </ListBox.Item>

                {categories.map((category) => (
                  <ListBox.Item
                    key={category}
                    id={category}
                    textValue={category}
                  >
                    {category}
                    <ListBox.ItemIndicator />
                  </ListBox.Item>
                ))}
              </ListBox>
            </Select.Popover>
          </Select>
        </section>

        {/* Project Type */}
        <section className="space-y-3">
          <div className="flex items-center gap-2">
            <BriefcaseBusiness
              size={16}
              className="text-[#635BFF]"
            />

            <h4 className="text-sm font-bold text-foreground">
              Project type
            </h4>
          </div>

          <div className="space-y-3 rounded-xl  bg-default-50/50 p-3">
            {projectTypes.map((type) => (
              <Checkbox
                key={type.value}
                isSelected={filters.budgetType.includes(type.value)}
                onChange={(checked) =>
                  toggleArrayFilter(
                    "budgetType",
                    type.value,
                    checked
                  )
                }
                className="w-full"
              >
                <Checkbox.Content>
                  <Checkbox.Control>
                    <Checkbox.Indicator />
                  </Checkbox.Control>

                  <span className="text-sm font-medium text-default-600">
                    {type.label}
                  </span>
                </Checkbox.Content>
              </Checkbox>
            ))}
          </div>
        </section>

        {/* Budget */}
        <section className="space-y-3">
          <div className="flex items-center gap-2">
            <Wallet size={16} className="text-[#635BFF]" />

            <h4 className="text-sm font-bold text-foreground">
              Budget range
            </h4>
          </div>

          <div className="grid grid-cols-2 gap-2">
            <Input
              type="number"
              min="0"
              label="Min budget"
              placeholder="0"
              value={filters.minBudget}
              onValueChange={(value) =>
                updateFilter("minBudget", value)
              }
              variant="bordered"
              radius="lg"
              size="sm"
              startContent={
                <span className="text-xs text-default-400">$</span>
              }
              classNames={{
                inputWrapper:
                  "border-default-200 bg-default-50 shadow-none",
              }}
            />

            <Input
              type="number"
              min="0"
              label="Max budget"
              placeholder="10000"
              value={filters.maxBudget}
              onValueChange={(value) =>
                updateFilter("maxBudget", value)
              }
              variant="bordered"
              radius="lg"
              size="sm"
              startContent={
                <span className="text-xs text-default-400">$</span>
              }
              classNames={{
                inputWrapper:
                  "border-default-200 bg-default-50 shadow-none",
              }}
            />
          </div>

          <p className="text-xs leading-5 text-default-400">
            Enter your preferred budget in USD.
          </p>
        </section>

        {/* Experience Level */}
        <section className="space-y-3">
          <div className="flex items-center gap-2">
            <BriefcaseBusiness
              size={16}
              className="text-[#635BFF]"
            />

            <h4 className="text-sm font-bold text-foreground">
              Experience level
            </h4>
          </div>

          <div className="space-y-3 rounded-xl border border-default-200 bg-default-50/50 p-3">
            {experienceLevels.map((level) => (
              <Checkbox
                key={level.value}
                isSelected={filters.experienceLevel.includes(
                  level.value
                )}
                onChange={(checked) =>
                  toggleArrayFilter(
                    "experienceLevel",
                    level.value,
                    checked
                  )
                }
                className="w-full"
              >
                <Checkbox.Content>
                  <Checkbox.Control>
                    <Checkbox.Indicator />
                  </Checkbox.Control>

                  <span className="text-sm font-medium text-default-600">
                    {level.label}
                  </span>
                </Checkbox.Content>
              </Checkbox>
            ))}
          </div>
        </section>

        {/* Duration */}
        <section className="space-y-3">
          <div className="flex items-center gap-2">
            <Clock size={16} className="text-[#635BFF]" />

            <h4 className="text-sm font-bold text-foreground">
              Project duration
            </h4>
          </div>

          <Select
            fullWidth
            placeholder="Any duration"
            selectedKey={filters.duration}
            onSelectionChange={(key) =>
              updateFilter("duration", key?.toString() || "all")
            }
          >
            <Label>Project Duration</Label>

            <Select.Trigger>
              <Select.Value />
              <Select.Indicator />
            </Select.Trigger>

            <Select.Popover>
              <ListBox>
                {durations.map((duration) => (
                  <ListBox.Item
                    key={duration.key}
                    id={duration.key}
                    textValue={duration.label}
                  >
                    {duration.label}
                    <ListBox.ItemIndicator />
                  </ListBox.Item>
                ))}
              </ListBox>
            </Select.Popover>
          </Select>
        </section>

        {/* Apply */}
        <Button
          onPress={handleApply}
          className="h-11 w-full rounded-xl bg-[#635BFF] text-sm font-bold text-white shadow-md shadow-[#635BFF]/20 transition-all hover:bg-[#5148ed]"
        >
          Apply filters
        </Button>

      </div>
    </Card>
  );
}
