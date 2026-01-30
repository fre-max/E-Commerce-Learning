export function filter(tab: string[], element_to_retract: string) {
  return tab.filter((e) => e !== element_to_retract);
}
