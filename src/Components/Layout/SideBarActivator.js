const SidebarupdateClass = (classNameToAdd) => {
  const elementsToRemove = document.getElementsByClassName("removeActive");
  for (let i = 0; i < elementsToRemove.length; i++) {
    elementsToRemove[i].classList.remove("active");
  }
  const elementsToAdd = document.getElementById(classNameToAdd);
  elementsToAdd?.classList.add("active");
};
export { SidebarupdateClass };
