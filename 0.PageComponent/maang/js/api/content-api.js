// === CONTENT API ===

let _data = null;

async function loadContent() {
  if (_data) return _data;
  const response = await fetch('./data/content.json');
  _data = await response.json();
  return _data;
}

function getMeta() { return _data?.meta; }
function getPositioning() { return _data?.positioning; }
function getRoleProfiles() { return _data?.roleProfiles; }
function getSeniorityStructure() { return _data?.seniorityStructure; }
function getIndustryFootprint() { return _data?.industryFootprint; }
function getSalaryLandscape() { return _data?.salaryLandscape; }
function getBreakingIn() { return _data?.breakingIn; }

export {
  loadContent,
  getMeta,
  getPositioning,
  getRoleProfiles,
  getSeniorityStructure,
  getIndustryFootprint,
  getSalaryLandscape,
  getBreakingIn
};
