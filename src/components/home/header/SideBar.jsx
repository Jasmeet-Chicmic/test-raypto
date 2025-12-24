import React, {Fragment, useState, useEffect} from "react";

import {SECTIONS} from "../../../assets/MockData/mockData";
import DropdownOptions from "./DropdownOptions";
import SideBarClosed from "./SideBarClosed";
import SidebarOption from "./SidebarOption";
import {StyledOpenedSidebar} from "./StyledSidebar";
import {useAppDispatch, useAppSelector} from "../../../store/hooks";
import {setSelectedOption, setSidebarOpen} from "../../../store/slices/uiSlice";
import IMAGES from "../../../assets/images";
import {useNavigate} from "react-router-dom";
import CasinoToggleButton from "./CasinoToggleButton";
import LanguageSwitcher from "../../Common/LanguageSwitcher/LanguageSwitcher";
import {useCasinoSections} from "../../../hooks/useCasinoSections";

/**
 * Helper to update all options in a group to a given expanded state.
 * Uses the `expandGroup` property to find matching options.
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

const SideBar = () => {
 const navigate = useNavigate();
 const dispatch = useAppDispatch();
 const {isTabletScreen, selectedOption, isSidebarOpen} = useAppSelector(
  (state) => state.ui
 );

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
   const option = updated[sectionIndex].options[optionIndex];
   option.isOpenedDropdown = !option.isOpenedDropdown;
   return updated;
  });
 };

 const handleOptionClick = (sidebarUrl) => {
  dispatch(setSelectedOption(sidebarUrl));
  navigate(sidebarUrl);
 };

 const handleCasinoClick = () => {
  expandCasino();
  // Find casino option by its property, not by index
  const casinoOption = sections
   .flatMap((s) => s.options)
   .find((opt) => opt.useCasinoToggleButton);

  if (casinoOption?.sidebarUrl) {
   dispatch(setSelectedOption(casinoOption.sidebarUrl));
   navigate(casinoOption.sidebarUrl);
  }
 };

 if (isTabletScreen && !isSidebarOpen) return null;

 return isSidebarOpen ? (
  <StyledOpenedSidebar className="sidebar-container">
   <div className="main-logo-container justify-between items-center flex">
    <button
     className="menu-btn mobile-menubtn"
     onClick={() => dispatch(setSidebarOpen(false))}
    >
     <img loading="lazy" src={IMAGES.hamburgerIcon} alt="menu" />
    </button>
    <div className="site-logo">
     <button className="logo" onClick={() => navigate("/")}>
      <img loading="lazy" src={IMAGES.fullLogo} alt="logo" />
     </button>
    </div>
   </div>

   <div className="custom-scroll sidebar-scroll">
    <div className="sidebar-content">
     {sections.map((section, sectionIndex) => (
      <div className="menu-items px-4" key={sectionIndex}>
       <div className="other-section flex">
        {section.options.map((option, optionIndex) => {
         const usesCasinoButton = Boolean(option.useCasinoToggleButton);
         const belongsToCasinoGroup = option.expandGroup === "casino";

         // Hide options in casino group (except the toggle) when collapsed
         if (belongsToCasinoGroup && !usesCasinoButton && !isCasinoExpanded) {
          return null;
         }

         const showDropdown =
          option.isOpenedDropdown &&
          option.dropdownOptions &&
          (!usesCasinoButton || isCasinoRoute);

         return (
          <Fragment key={`${sectionIndex}-${optionIndex}`}>
           {usesCasinoButton ? (
            <CasinoToggleButton
             isOpen={isCasinoExpanded && isCasinoRoute}
             onClick={handleCasinoClick}
            />
           ) : (
            <SidebarOption
             onClick={() => handleOptionClick(option.sidebarUrl)}
             onClickDropdown={() =>
              handleDropdownClick(sectionIndex, optionIndex)
             }
             {...option}
             text={option.text}
             isActive={option.sidebarUrl === selectedOption}
            />
           )}

           {showDropdown && (
            <div id={usesCasinoButton ? "casino-dropdown-options" : undefined}>
             <DropdownOptions
              options={option.dropdownOptions}
              onSubOptionClick={(_, sidebarUrl) =>
               handleOptionClick(sidebarUrl)
              }
              activeSubOptionIndex={selectedOption}
             />
            </div>
           )}
          </Fragment>
         );
        })}
       </div>
      </div>
     ))}
    </div>
   </div>

   <div className="mt-auto language-menu w-full p-4">
    <LanguageSwitcher className="w-full !m-0" />
   </div>
  </StyledOpenedSidebar>
 ) : (
  <SideBarClosed toggleSideBar={(value) => dispatch(setSidebarOpen(value))} />
 );
};

export default SideBar;
