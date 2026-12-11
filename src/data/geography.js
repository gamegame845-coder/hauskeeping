// Navigation areas, not a statement of a property's regulatory designation.
// Gwangju/Jeonnam share a jurisdiction from 2026-07-01; reference geometry
// retains both original shapes and selects them together.
export const REGIONS = [
  { id: "seoul", name: "서울", fullName: "서울특별시", group: "서울", shapes: ["seoul"] },
  { id: "gyeonggi", name: "경기", fullName: "경기도", group: "경기·인천", shapes: ["gyeonggi"] },
  { id: "incheon", name: "인천", fullName: "인천광역시", group: "경기·인천", shapes: ["incheon"] },
  { id: "busan", name: "부산", fullName: "부산광역시", shapes: ["busan"] },
  { id: "daegu", name: "대구", fullName: "대구광역시", shapes: ["daegu"] },
  { id: "daejeon", name: "대전", fullName: "대전광역시", shapes: ["daejeon"] },
  { id: "ulsan", name: "울산", fullName: "울산광역시", shapes: ["ulsan"] },
  { id: "sejong", name: "세종", fullName: "세종특별자치시", shapes: ["sejong"] },
  { id: "gangwon", name: "강원", fullName: "강원특별자치도", shapes: ["gangwon"], aliases: ["강원도"] },
  { id: "chungbuk", name: "충북", fullName: "충청북도", shapes: ["north-chungcheong"] },
  { id: "chungnam", name: "충남", fullName: "충청남도", shapes: ["south-chungcheong"] },
  { id: "jeonbuk", name: "전북", fullName: "전북특별자치도", shapes: ["north-jeolla"], aliases: ["전라북도"] },
  { id: "jeonnam-gwangju", name: "전남·광주", fullName: "전남광주통합특별시", shapes: ["south-jeolla", "gwangju"], aliases: ["전남", "전남도", "전라남도", "광주", "광주시", "광주광역시", "전남광주"] },
  { id: "gyeongbuk", name: "경북", fullName: "경상북도", shapes: ["north-gyeongsang"] },
  { id: "gyeongnam", name: "경남", fullName: "경상남도", shapes: ["south-gyeongsang"] },
  { id: "jeju", name: "제주", fullName: "제주특별자치도", shapes: ["jeju"] },
].map((region) => ({
  group: "비수도권", ...region,
  aliases: [...new Set([...(region.aliases || []), ...(!region.name.includes("·") ? [`${region.name}${region.fullName.endsWith("도") ? "도" : "시"}`] : [])])],
}));

export const regionById = (id) => REGIONS.find((region) => region.id === id);
export const regionByName = (name) => REGIONS.find((region) => [region.name, region.fullName, ...region.aliases].includes(name));
export const regionForShape = (id) => REGIONS.find((region) => region.shapes.includes(id));

export function matchesPolicyRegion(policy, name) {
  if (name === "전체" || policy.regions.includes("전국") || policy.regions.includes(name)) return true;
  const selected = regionByName(name);
  if (selected) return policy.regions.some((scope) => scope === selected.group || regionByName(scope)?.id === selected.id);
  // Broad archive controls must include records scoped to a single province too.
  return policy.regions.some((scope) => regionByName(scope)?.group === name);
}
