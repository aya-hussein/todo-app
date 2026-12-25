const FilterTabs=({filter,onFilterChange,todos,leftCount,doneCount})=>{
    const filters = ["all", "active", "done"];
    return (
        <div>
            {filters.map((f) => (
                <button
                    key={f}
                    className={filter === f ? "active" : ""}
                    onClick={() => onFilterChange(f)}>
                    {
                          f==="done" ?
                            f.charAt(0).toUpperCase() + String(f).slice(1)+" ("+ doneCount +")"
                        : f==="active" ?
                            f.charAt(0).toUpperCase() + String(f).slice(1)+" ("+ leftCount +")"
                        : f.charAt(0).toUpperCase() + String(f).slice(1)+" ("+ (doneCount+leftCount) +")"
                    }
                </button>
            ))}
        </div>
    )
}
export default FilterTabs;