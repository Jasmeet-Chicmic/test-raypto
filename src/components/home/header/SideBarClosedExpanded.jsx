import React, {useState, useEffect} from "react";
import {SECTIONS} from "../../../assets/MockData/mockData";
import {useAppSelector, useAppDispatch} from "../../../store/hooks";
import {useNavigate} from "react-router-dom";
import Divider from "../../Common/Divider/Divider";
import {setSelectedOption} from "../../../store/slices/uiSlice";
import {Tooltip} from "react-tooltip";
import {useCasinoSections} from "../../../hooks/useCasinoSections";

/**
 * Helper to update all options in a group to a given expanded state.
 */
const updateExpandGroup = (sections, groupName, isExpanded) => {
 return sections.map((section) => ({
  ...section,
  options: section.options.map((option) => ({
   ...option,
   isOpenedDropdown:
    option.expandGroup === groupName ? isExpanded : option.isOpenedDropdown,
  })),
 }));
};

const SideBarClosedExpanded = () => {
 const selectedOption = useAppSelector((state) => state.ui.selectedOption);
 const navigate = useNavigate();
 const dispatch = useAppDispatch();

 // Casino expansion state from hook
 const {isCasinoExpanded, isCasinoRoute, expandCasino} = useCasinoSections();

 // Local sections state
 const [sections, setSections] = useState(SECTIONS);

 // Sync all options in "casino" group with expansion state
 useEffect(() => {
  setSections((prev) => updateExpandGroup(prev, "casino", isCasinoExpanded));
 }, [isCasinoExpanded]);

 const handleDropdownClick = (sectionIndex, optionIndex) => {
  setSections((prev) => {
   const updated = [...prev];
   updated[sectionIndex].options[optionIndex].isOpenedDropdown =
    !updated[sectionIndex].options[optionIndex].isOpenedDropdown;
   return updated;
  });
 };

 const handleOptionClick = (sidebarUrl) => {
  dispatch(setSelectedOption(sidebarUrl));
  navigate(sidebarUrl);
 };

 const handleCasinoClick = () => {
  expandCasino();
  const casinoOption = sections
   .flatMap((s) => s.options)
   .find((opt) => opt.useCasinoToggleButton);

  if (casinoOption?.sidebarUrl) {
   dispatch(setSelectedOption(casinoOption.sidebarUrl));
   navigate(casinoOption.sidebarUrl);
  }
 };

 const renderIcon = (icon, isActive = false, size = 24) => {
  if (!icon) return null;
  const props = {
   className: isActive ? "activated" : "",
   style: {width: size, height: size},
  };
  return typeof icon === "string" ? (
   <img loading="lazy" src={icon} alt="icon" {...props} />
  ) : (
   React.createElement(icon, props)
  );
 };

 return (
  <div className="sidebar-content custom-scroll scrollbar-hide">
   {sections.map((section, sectionIndex) => (
    <React.Fragment key={sectionIndex}>
     <div className="section">
      {section.options.map((option, optionIndex) => {
       const isActive = option.sidebarUrl === selectedOption;
       const hasSubOptions = option?.dropdownOptions?.length;
       const usesCasinoButton = Boolean(option.useCasinoToggleButton);
       const belongsToCasinoGroup = option.expandGroup === "casino";

       // Hide options in casino group (except toggle) when collapsed
       if (belongsToCasinoGroup && !usesCasinoButton && !isCasinoExpanded) {
        return null;
       }

       const showDropdown =
        option.isOpenedDropdown &&
        hasSubOptions &&
        (!usesCasinoButton || isCasinoRoute);

       const handleClick = () => {
        if (option.isDisabled) return;
        if (usesCasinoButton) {
         handleCasinoClick();
        } else if (hasSubOptions) {
         handleDropdownClick(sectionIndex, optionIndex);
        } else {
         handleOptionClick(option.sidebarUrl);
        }
       };

       return (
        <React.Fragment key={`${sectionIndex}-${optionIndex}`}>
         <div
          className={`parent-option ${isActive ? "active" : ""} ${
           option.isDisabled ? "disabled" : ""
          }`}
          onClick={handleClick}
          style={{
           cursor: option.isDisabled ? "not-allowed" : "pointer",
           opacity: option.isDisabled ? 0.5 : 1,
          }}
          data-tooltip-id="sidebar-tooltip"
          data-tooltip-content={option.text}
         >
          {renderIcon(option.icon, isActive)}
         </div>

         {showDropdown && (
          <div className="child-options">
           {option.dropdownOptions.map((subOption, subIndex) => (
            <div
             key={subIndex}
             className={`child-option ${
              subOption.sidebarUrl === selectedOption ? "active" : ""
             }`}
             onClick={() => handleOptionClick(subOption.sidebarUrl)}
             data-tooltip-id="sidebar-tooltip"
             data-tooltip-content={subOption.text}
            >
             {renderIcon(
              subOption.icon,
              subOption.sidebarUrl === selectedOption,
              22
             )}
            </div>
           ))}
           <Divider className="separator" />
          </div>
         )}
        </React.Fragment>
       );
      })}
      {sectionIndex !== sections.length - 1 && sectionIndex !== 0 && (
       <Divider />
      )}
     </div>
    </React.Fragment>
   ))}
   <Tooltip id="sidebar-tooltip" place="right" />
  </div>
 );
};

export default SideBarClosedExpanded;
