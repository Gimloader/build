import { compareSemver } from '../util.js';
import { SingleConfigSchemaType, WorkspaceConfigSchemaType } from './schema.js';

export function createHeader(config: SingleConfigSchemaType, baseConfig?: WorkspaceConfigSchemaType) {
    let meta = `/**
 * @name ${config.name}
 * @description ${config.description}
 * @author ${config.author}`;
   
    if(config.version) meta += `\n * @version ${config.version}`;
    if(config.downloadUrl) meta += `\n * @downloadUrl ${config.downloadUrl}`;
    if(config.webpage) meta += `\n * @webpage ${config.webpage}`;

    if(config.reloadRequired === true) meta += '\n * @reloadRequired true';
    else if(config.reloadRequired === "ingame") meta += '\n * @reloadRequired ingame';
    else if(config.reloadRequired === "notingame") meta += '\n * @reloadRequired notingame';

    const libs = config.needsLibs ?? config.libs;
    if(libs) {
        for(const lib of libs) {
            meta += `\n * @needsLib ${lib}`;
        }
    }

    if(config.optionalLibs) {
        for(const lib of config.optionalLibs) {
            meta += `\n * @optionalLib ${lib}`;
        }
    }

    if(config.needsPlugins) {
        for(const plugin of config.needsPlugins) {
            meta += `\n * @needsPlugin ${plugin}`;
        }
    }

    if(!config.isLibrary && config.hasSettings) {
        meta += '\n * @hasSettings true'
    }
    
    if(config.gamemodes) {
        for(const gamemode of config.gamemodes) {
            meta += `\n * @gamemode ${gamemode}`;
        }
    }
    
    if(config.changelog) {
        const maxChangelogVersions = config.maxChangelogVersions ?? baseConfig?.maxChangelogVersions;
        if(maxChangelogVersions === undefined) {
            for(const change of config.changelog) {
                meta += `\n * @changelog ${change}`;
            }
        } else {
            const versionRegex = /\s*\[(\d+(?:\.\d+)*)\]/;
            const versionEntries: Record<string, string[]> = {};
            const blankEntries: string[] = [];

            for(const change of config.changelog) {
                const match = change.match(versionRegex);
                if(match) {
                    versionEntries[match[1]] ??= [];
                    versionEntries[match[1]].push(change);
                } else {
                    blankEntries.push(change);
                }
            }

            const versions = Object.keys(versionEntries).sort(compareSemver).slice(0, maxChangelogVersions);
            for(const version of versions) {
                for(const change of versionEntries[version]) {
                    meta += `\n * @changelog ${change}`;
                }
            }
        }
    }

    if(config.isLibrary) meta += '\n * @isLibrary true';
    if(config.deprecated !== undefined) meta += `\n * @deprecated ${config.deprecated}`;
    meta += '\n */';
   
    return meta;
}