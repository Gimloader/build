import * as z from 'zod';

const DependencySchema = z.union([
    z.array(z.object({
        name: z.string(),
        url: z.string().optional()
    })),
    z.string()
]);

export const SingleConfigSchema = z.object({
    type: z.literal("single").optional(),
    input: z.string(),
    name: z.string(),
    description: z.string(),
    author: z.string(),
    version: z.string().optional(),
    downloadUrl: z.string().optional(),
    webpage: z.string().optional(),
    reloadRequired: z.union([z.boolean(), z.literal("ingame"), z.literal("notingame")]).optional(),
    // libs is deprecated, use needsLibs instead
    libs: z.array(z.string()).optional(),
    needsLibs: DependencySchema.optional(),
    optionalLibs: DependencySchema.optional(),
    needsPlugins: DependencySchema.optional(),
    gamemodes: z.array(z.string()).optional(),
    outdir: z.nullable(z.string()).optional(),
    plugins: z.array(z.any()).optional(),
    injectCss: z.boolean().optional(),
    maxChangelogVersions: z.number().optional(),
    esbuildOptions: z.record(z.string(), z.any()).optional(),
    isLibrary: z.boolean().optional(),
    deprecated: z.string().optional(),
    changelog: z.array(z.string()).optional(),
    // Not sure if there's a way to make this conditional based on isLibrary
    hasSettings: z.boolean().optional()
});

export const WorkspaceConfigSchema = z.object({
    type: z.literal("workspace"),
    relativeOutput: z.boolean().optional(),
    splitPluginsAndLibraries: z.boolean().optional(),
    outdir: z.string().optional(),
    plugins: z.array(z.any()).optional(),
    injectCss: z.boolean().optional(),
    maxChangelogVersions: z.number().optional(),
    esbuildOptions: z.record(z.string(), z.any()).optional(),
    alias: z.record(z.string(), z.string()).optional().default({}).transform((obj) => {
        // make the keys lowercase
        let newObj: Record<string, string> = {};
        for(const key in obj) {
            newObj[key.toLowerCase()] = obj[key];
        }
        
        return newObj;
    }),
    autoAlias: z.array(z.string()).optional()
});

export const ConfigSchema = z.discriminatedUnion("type", [
    SingleConfigSchema,
    WorkspaceConfigSchema
]);

export type ConfigSchemaType = z.infer<typeof ConfigSchema>;
export type WorkspaceConfigSchemaType = z.infer<typeof WorkspaceConfigSchema>;
export type SingleConfigSchemaType = z.infer<typeof SingleConfigSchema>;
