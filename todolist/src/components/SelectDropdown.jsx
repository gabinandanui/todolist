import React from 'react'
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectLabel,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
const SelectDropdown = ({handleSelectDropdown, list}) => {

  return (
    <Select onValueChange={handleSelectDropdown}>
      <SelectTrigger className="w-[180px] text-white">
        <SelectValue placeholder="Select a user" />
      </SelectTrigger>
      <SelectContent className="w-[180px] dark:text-white">
        <SelectGroup>
          <SelectLabel>Select</SelectLabel>

          {list.map((name)=>{
           return <SelectItem key={name} value={name}>{name}</SelectItem>
          })}
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}

export default SelectDropdown