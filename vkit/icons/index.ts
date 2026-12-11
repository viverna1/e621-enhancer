import { SettingsIcon } from "./settings";

export { SettingsIcon };

export const icons = { settings: SettingsIcon } as const;
export type IconName = keyof typeof icons;
