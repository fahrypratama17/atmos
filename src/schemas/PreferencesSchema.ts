import z from 'zod';

export const TemperatureUnitSchema = z.enum(['C', 'F']);
export const WindUnitSchema = z.enum(['km/h', 'mph']);

export const PreferenceSchema = z.object({
  temperatureUnit: TemperatureUnitSchema,
  windUnit: WindUnitSchema,
});

export type TemperatureUnit = z.infer<typeof TemperatureUnitSchema>;
export type WindUnit = z.infer<typeof WindUnitSchema>;
export type Preferences = z.infer<typeof PreferenceSchema>;
