# Table of Contents
"Personalized": There may be cause to directly or indirectly edit this on your personal instance
"Standardized": Everything else
"Tracked": Whether it is tracked with the template, and thus may be changed during updates
## Directories
- .cache
    -  
    **Clientside, Standardized**
    Created by Cynosure library mod, tracks certain mod data
- .mixin.out
    -  
    **Clientside, Personalized**
    Stores local mixin info and logs
- .sable
    -  
    **Clientside, Standardized**
    Stores physics libraries powering Sable -> Aeronautics
- config
    -  
    **Clientside, Personalized**
    Settings and configurations for all mods, as running in your immediate current instance. I highly recommend making desired settings changes in `defaultconfigs` instead (change there then delete equivalent file here), so it persists between worlds and across updates.
- crash-reports
    -  
    **Clientside, Personalized**
    Stores crash reports!
- defaultconfigs
    -  
    **Clientside, Personalized, Tracked**
    Settings and configurations for all mods, base state (i.e. would apply if you made a new world).
- Distant_Horizons_server_data
    -  
    **Clientside, Personalized**
    Stores the LOD information for all chunks you've visited, for rendering by Distant Horizons
- downloads
    - 
    **Clientside, Personalized**
    Honestly? not a clue
- kubejs 
    -  
    **Clientside, Standardized, Tracked**
    KubeJS scripts packaged with the modpack, certain recipe edits and other data-driven adjustments
- local
    -  
    **Clientside, Personalized**
    For local KubeJS scripts, developer use only.
- logs
    -  
    **Clientside, Personalized**
    Logs of your local instance
- moddata
    -  
    **Clientside, Personalized**
    Created by Cynosure library mod, tracks certain mod data
- modernfix
    -  
    **Clientside, Standardizedm, Tracked**
    ModernFix is an efficiency mod, and locally caches some commonly loaded resources
- mods
    -  
    **Clientside, Standardized, Tracked**
    Tracks mod versions and stores JARs. Only the index is tracked in version control, prism will load the JARs from the index
- resourcepacks
    -  
    **Clientside, Personalized, Tracked**
    Stores all resource packs you add. **If you want to add another resource or texture pack for yourself, include the file here**
- saves
    -  
    **Clientside, Personalized**
    Stores saves for all singleplayer worlds
- schematics
    -  
    **Clientside, Personalized**
    Stores nbt data for any schematics you create. **If someone sends you a schematic to use, include the file here**
- screenshots
    -  
    **Clientside, Personalized**
    Stores outputs of all F2 screenshots
- server-resource-packs
    -  
    **Clientside, Standardized**
    Stores all resource packs forced by the server
- shaderpacks
    -  
    **Clientside, Personalized**
    Stores all shader packs. **If you want to use a shaderpack, include the file here**
- texturepacks
    -  
    **Clientside, Personalized**
    Prism makes this, I'm unsure why it exists. Put texture packs in the `resourcepacks` directory 
## Files
- .qmenu_opened.marker
    -  
    **Clientside, Personalized**
    Tracks menu open state for certain mods
- emi.json
    -  
    **Clientside, Personalized**
    Stores configurations and saved recipies for EMI item viewer mod
- icon.png
    -  
    **Clientside, Personalized**
    Unsure, may determine instance icon?
- imgui.ini
    -  
    **Clientside, Personalized**
    UI info powering various mods/UI/graphics overlays
- options.txt
    -  
    **Clientside, Personalized**
    Your personal game settings. Key bindings, graphics preferences, etc. Anything you can edit from the in-games settings menu.
- README.md
    -  
    **Clientside, Standardized, Tracked**
    This file! Explains the role of every file in the pack
- rhino.local.properties
    -  
    **Clientside, Personalized**
    Configurations and bindings for Rhino, which underpins KubeJS
- servers.dat
    -  
    **Clientside, Standardized, Tracked**
    Stores the information of any connected servers
- servers.dat_old
    -  
    **Clientside, Standardized, Tracked**
    Backup of servers.dat