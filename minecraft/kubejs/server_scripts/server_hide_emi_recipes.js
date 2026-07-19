/*
    This is absolutely horrid code. At some point, take a cleanup pass to break all out into nice clean functions, and lean more on JSON files to drive data. 
*/


ServerEvents.recipes(event => {
    // Misc recipes to toss
    event.remove({ id: "tfmg:compacting/cast_iron" });
    event.remove({ id: "createbigcannons:mixing/alloy_steel" });
    event.remove({ id: "createbigcannons/compacting/forge_steel_ingot" });
    // event.remove({ id: "createbigcannons:compacting/forge_steel_nugget" });
    // event.remove({ id: "createbigcannons:compacting/forge_steel_ingot" });
    // event.remove({ id: "createbigcannons:compacting/forge_steel_block" });
    event.remove({ id:"createmetallurgy:alloying/bronze" });
    event.remove({ id:"createmetallurgy:alloying/necromium" });
    event.remove({ id:"createmetallurgy:alloying/void_steel" });

    event.remove({ not: { id: "createbigcannons:compacting/packed_gunpowder" }, not: { id: "createbigcannons:compacting/iron_to_cast_iron_ingot" }, mod: "createbigcannons", type: "create:compacting" });
        // not packed_gunpowder
        // not iron_to_cast_iron_ingot
        // TODO: not working

    const moltensToStandardizeStruct = JsonIO.read('kubejs/data/emi_entries_to_hide.json');
    const moltensToStandardize = moltensToStandardizeStruct.Moltens;
    console.log(moltensToStandardize);
    
    ////////////////////////////////////
    // MEANS: Metallurgy Molten Steel //
    ////////////////////////////////////

    {
        // remove steel alloying recipe
        event.remove({ id: "createmetallurgy:alloying/steel" });

        // transfer block melt
        event.remove({ id: "createmetallurgy:bulk_melting/steel/block" });
        event.custom({
            "neoforge:conditions": [
                {
                    type: "neoforge:not",
                    value: {
                        type: "neoforge:tag_empty",
                        tag: "c:storage_blocks/steel"
                    }
                }
            ],
            type: "createmetallurgy:bulk_melting",
            ingredients: [
                {
                    tag: "c:storage_blocks/steel"
                }
            ],
            minHeatRequirement: 7,
            processing_time: 224,
            results: [
                {
                    amount: 810,
                    id: "tfmg:molten_steel"
                }
            ]
        });
        
        // transfer skeleton alloy melt
        event.remove({ id: "createmetallurgy:entity_melting/wither_skeleton" });
        event.custom({
            type: "createmetallurgy:entity_melting",
            entity: {
                type: "minecraft:wither_skeleton",
                damage: 4
            },
            ingredients: [
                {
                    type: "neoforge:single",
                    amount: 270,
                    fluid: "createmetallurgy:molten_iron"
                }
            ],
            minHeatRequirement: 9,
            results: [
                {
                    amount: 270,
                    id: "tfmg:molten_steel"
                }
            ]
        });

        // transfer plate melt
        event.remove({ id: "createmetallurgy:melting/steel/plate" });
        event.custom({
            "neoforge:conditions": [
                {
                    type: "neoforge:not",
                    value: {
                        type: "neoforge:tag_empty",
                        tag: "c:plates/steel"
                    }
                }
            ],
            type: "createmetallurgy:melting",
            heat_requirement: "heated",
            ingredients: [
                {
                    tag: "c:plates/steel"
                }
            ],
            processing_time: 40,
            results: [
                {
                    amount: 90,
                    id: "tfmg:molten_steel"
                }
            ]
        });

        // transfer rod melt
        event.remove({ id: "createmetallurgy:melting/steel/rod" });
        event.custom({
            "neoforge:conditions": [
                {
                    type: "neoforge:not",
                    value: {
                        type: "neoforge:tag_empty",
                        tag: "c:rods/steel"
                    }
                }
            ],
            type: "createmetallurgy:melting",
            heat_requirement: "heated",
            ingredients: [
                {
                    tag: "c:rods/steel"
                }
            ],
            processing_time: 20,
            results: [
                {
                    amount: 45,
                    id: "tfmg:molten_steel"
                }
            ]
        });

        // transfer nugget melt
        event.remove({ id: "createmetallurgy:melting/steel/nugget" });
        event.custom({
            "neoforge:conditions": [
                {
                    type: "neoforge:not",
                    value: {
                        type: "neoforge:tag_empty",
                        tag: "c:nuggets/steel"
                    }
                }
            ],
            type: "createmetallurgy:melting",
            heat_requirement: "heated",
            ingredients: [
                {
                    tag: "c:nuggets/steel"
                }
            ],
            processing_time: 4,
            results: [
                {
                    amount: 10,
                    id: "tfmg:molten_steel"
                }
            ]
        });

        // transfer ingot melt
        event.remove({ id: "createmetallurgy:melting/steel/ingot" });
        event.custom({
            "neoforge:conditions": [
                {
                    type: "neoforge:not",
                    value: {
                        type: "neoforge:tag_empty",
                        tag: "c:ingots/steel"
                    }
                }
            ],
            type: "createmetallurgy:melting",
            heat_requirement: "heated",
            ingredients: [
                {
                    tag: "c:ingots/steel"
                }
            ],
            processing_time: 40,
            results: [
                {
                    amount: 90,
                    id: "tfmg:molten_steel"
                }
            ]
        });

    }
    
    ///////////////////////////////////
    // USES: Metallurgy Molten Steel //
    ///////////////////////////////////

    {
        // ingot table casting
        event.remove({ id: "createmetallurgy:casting_in_table/steel/ingot" });
        /*event.custom({
            "type": "createmetallurgy:casting_in_table",
            "ingredients": [
                {
                    type: "neoforge:single",
                    amount: 90,
                    fluid: "tfmg:molten_steel"
                },
                {
                    item: "createmetallurgy:graphite_ingot_mold"
                }
            ],
            processing_time: 60,
            result: {
                item: {
                    count: 1,
                    id: "tfmg:steel_ingot"
                }
            }
        });*/

        // block basin casting
        event.remove({ id: "createmetallurgy:casting_in_basin/steel/block" });
        /*event.custom({
            type: "createmetallurgy:casting_in_basin",
            ingredients: [
                {
                    type: "neoforge:single",
                    amount: 810,
                    fluid: "tfmg:molten_steel"
                }
            ],
            processing_time: 400,
            result: {
                item: {
                    count: 1,
                    id: "tfmg:steel_block"
                }
            }
        });*/
    }

    /////////////////////////////////////
    // MEANS: Big Cannons Molten Steel //
    /////////////////////////////////////

    {
        event.remove({ id: "createbigcannons:melting/melt_steel_block"});
        /*event.custom({
            "neoforge:conditions": [
                {
                    type: "neoforge:not",
                    value: {
                        type: "neoforge:tag_empty",
                        tag: "c:storage_blocks/steel"
                    }
                }
            ],
            type: "createbigcannons:melting",
            heat_requirement: "heated",
            ingredients: [
                {
                    tag: "c:storage_blocks/steel"
                }
            ],
            processing_time: 1620,
            results: [
                {
                    amount: 810,
                    id: "tfmg:molten_steel"
                }
            ]
        })*/

        event.remove({ id: "createbigcannons:melting/melt_steel_ingot"});
        /*event.custom({
            "neoforge:conditions": [
                {
                    type: "neoforge:not",
                    value: {
                        type: "neoforge:tag_empty",
                        tag: "c:ingots/steel"
                    }
                }
            ],
            type: "createbigcannons:melting",
            heat_requirement: "heated",
            ingredients: [
                {
                    tag: "c:ingots/steel"
                }
            ],
            processing_time: 180,
            results: [
                {
                    amount: 90,
                    id: "tfmg:molten_steel"
                }
            ]
        })*/

        event.remove({ id: "createbigcannons:melting/melt_steel_nugget"});
        /*event.custom({
            "neoforge:conditions": [
                {
                    type: "neoforge:not",
                    value: {
                        type: "neoforge:tag_empty",
                        tag: "c:nuggets/steel"
                    }
                }
            ],
            type: "createbigcannons:melting",
            heat_requirement: "heated",
            ingredients: [
                {
                    tag: "c:nuggets/steel"
                }
            ],
            processing_time: 20,
            results: [
                {
                    amount: 10,
                    id: "tfmg:molten_steel"
                }
            ]
        })*/
    }

    ////////////////////////////////////
    // USES: Big Cannons Molten Steel //
    ////////////////////////////////////

    {
        console.log("SEARCHME");
        // event.remove({ id: "createbigcannons:unbored_large_steel_cannon_layer" });
        // event.remove(Fluid.of("createbigcannons:molten_steel"));
    }

    ////////////////////////////
    // MEANS: Metallurgy Coke //
    ////////////////////////////

    {
        event.remove({ id: "createmetallurgy:crafting/materials/coke_block" });
        event.remove({ id: "createmetallurgy:crafting/materials/coke_from_block" });
        event.remove({ id: "createmetallurgy:smelting/coke_from_coal" });
        event.remove({ id: "createmetallurgy:blasting/coke_from_coal" });
    }

    ///////////////////////////
    // USES: Metallurgy Slag //
    ///////////////////////////

    {
        //slag block
        event.remove({ id: "createmetallurgy:crafting/materials/slag_block" });
        event.remove({ id: "createmetallurgy:crafting/materials/slag_from_block" });
        event.remove({ id: "createmetallurgy:casting_in_table/slag_casting" });

        //tuff from slag
        event.remove({ id: "createmetallurgy:compacting/tuff_from_slag" });
        event.custom({
            type: "create:compacting",
            ingredients: [
                {
                    item: "tfmg:slag"
                },
                {
                    item: "tfmg:slag"
                },
                {
                    item: "tfmg:slag"
                },
                {
                    item: "tfmg:slag"
                },
                {
                    item: "minecraft:gravel"
                },
                {
                    item: "minecraft:cobblestone"
                }
            ],
            results: [
                {
                    id: "minecraft:tuff"
                }
            ]
        });

        // block basin casting
        event.remove({ id: "createmetallurgy:casting_in_basin/slag_block_casting" });
        event.custom({
            type: "createmetallurgy:casting_in_basin",
            ingredients: [
                {
                    type: "neoforge:single",
                    amount: 20,
                    fluid: "tfmg:molten_slag"
                }
            ],
            processing_time: 90,
            result: {
                item: {
                    count: 1,
                    id: "tfmg:slag_block"
                }
            }
        
        });

        // molten slag
        // bulk melting
        {
            // raw lithium
            event.remove({ id: "createmetallurgy:bulk_melting/lithium/raw_block" });
            event.custom({
                "neoforge:conditions": [
                    {
                        type: "neoforge:not",
                        value: {
                            type: "neoforge:tag_empty",
                            tag: "c:storage_blocks/raw_lithium"
                        }
                    }
                ],
                type: "createmetallurgy:bulk_melting",
                ingredients: [
                    {
                        tag: "c:storage_blocks/raw_lithium"
                    }
                ],
                minHeatRequirement: 0,
                processing_time: 224,
                results: [
                    {
                        amount: 810,
                        id: "createmetallurgy:molten_lithium"
                    },
                    {
                        amount: 405,
                        id: "tfmg:molten_slag"
                    }
                ]
            });

            // raw nickel
            event.remove({ id: "createmetallurgy:bulk_melting/nickel/raw_block" });
            event.custom({
                "neoforge:conditions": [
                    {
                        type: "neoforge:not",
                        value: {
                            type: "neoforge:tag_empty",
                            tag: "c:storage_blocks/raw_nickel"
                        }
                    }
                ],
                type: "createmetallurgy:bulk_melting",
                ingredients: [
                    {
                        tag: "c:storage_blocks/raw_nickel"
                    }
                ],
                minHeatRequirement: 7,
                processing_time: 224,
                results: [
                    {
                        amount: 810,
                        id: "createmetallurgy:molten_nickel"
                    },
                    {
                        amount: 405,
                        id: "tfmg:molten_slag"
                    }
                ]
            });

            // raw copper
            event.remove({ id: "createmetallurgy:bulk_melting/copper/raw_block" });
            event.custom({
                "neoforge:conditions": [
                    {
                        type: "neoforge:not",
                        value: {
                            type: "neoforge:tag_empty",
                            tag: "c:storage_blocks/raw_copper"
                        }
                    }
                ],
                type: "createmetallurgy:bulk_melting",
                ingredients: [
                    {
                        tag: "c:storage_blocks/raw_copper"
                    }
                ],
                minHeatRequirement: 5,
                processing_time: 224,
                results: [
                    {
                        amount: 810,
                        id: "createmetallurgy:molten_copper"
                    },
                    {
                        amount: 405,
                        id: "tfmg:molten_slag"
                    }
                ]
            });
            
            // raw zinc
            event.remove({ id: "createmetallurgy:bulk_melting/zinc/raw_block" });
            event.custom({
                "neoforge:conditions": [
                    {
                        type: "neoforge:not",
                        value: {
                            type: "neoforge:tag_empty",
                            tag: "c:storage_blocks/raw_zinc"
                        }
                    }
                ],
                type: "createmetallurgy:bulk_melting",
                ingredients: [
                    {
                        tag: "c:storage_blocks/raw_zinc"
                    }
                ],
                minHeatRequirement: 2,
                processing_time: 224,
                results: [
                    {
                        amount: 810,
                        id: "createmetallurgy:molten_zinc"
                    },
                    {
                        amount: 405,
                        id: "tfmg:molten_slag"
                    }
                ]
            });
            
            // raw lead
            event.remove({ id: "createmetallurgy:bulk_melting/lead/raw_block" });
            event.custom({
                "neoforge:conditions": [
                    {
                        type: "neoforge:not",
                        value: {
                            type: "neoforge:tag_empty",
                            tag: "c:storage_blocks/raw_lead"
                        }
                    }
                ],
                type: "createmetallurgy:bulk_melting",
                ingredients: [
                    {
                        tag: "c:storage_blocks/raw_lead"
                    }
                ],
                minHeatRequirement: 1,
                processing_time: 224,
                results: [
                    {
                        amount: 810,
                        id: "createmetallurgy:molten_lead"
                    },
                    {
                        amount: 405,
                        id: "tfmg:molten_slag"
                    }
                ]
            });
            
            // raw iron
            event.remove({ id: "createmetallurgy:bulk_melting/iron/raw_block" });
            event.custom({
                "neoforge:conditions": [
                    {
                        type: "neoforge:not",
                        value: {
                            type: "neoforge:tag_empty",
                            tag: "c:storage_blocks/raw_iron"
                        }
                    }
                ],
                type: "createmetallurgy:bulk_melting",
                ingredients: [
                    {
                        tag: "c:storage_blocks/raw_iron"
                    }
                ],
                minHeatRequirement: 7,
                processing_time: 224,
                results: [
                    {
                        amount: 810,
                        id: "createmetallurgy:molten_iron"
                    },
                    {
                        amount: 405,
                        id: "tfmg:molten_slag"
                    }
                ]
            });
            
            // raw gold
            event.remove({ id: "createmetallurgy:bulk_melting/gold/raw_block" });
            event.custom({
                "neoforge:conditions": [
                    {
                        type: "neoforge:not",
                        value: {
                            type: "neoforge:tag_empty",
                            tag: "c:storage_blocks/raw_gold"
                        }
                    }
                ],
                type: "createmetallurgy:bulk_melting",
                ingredients: [
                    {
                        tag: "c:storage_blocks/raw_gold"
                    }
                ],
                minHeatRequirement: 5,
                processing_time: 224,
                results: [
                    {
                        amount: 810,
                        id: "createmetallurgy:molten_gold"
                    },
                    {
                        amount: 405,
                        id: "tfmg:molten_slag"
                    }
                ]
            });
            
            // raw tungsten
            event.remove({ id: "createmetallurgy:bulk_melting/tungsten/raw_block" });
            event.custom({
                "neoforge:conditions": [
                    {
                        type: "neoforge:not",
                        value: {
                            type: "neoforge:tag_empty",
                            tag: "c:storage_blocks/raw_tungsten"
                        }
                    }
                ],
                type: "createmetallurgy:bulk_melting",
                ingredients: [
                    {
                        tag: "c:storage_blocks/raw_tungsten"
                    }
                ],
                minHeatRequirement: 17,
                processing_time: 224,
                results: [
                    {
                        amount: 810,
                        id: "createmetallurgy:molten_tungsten"
                    },
                    {
                        amount: 405,
                        id: "tfmg:molten_slag"
                    }
                ]
            });
            
        }

        //foundry melting
        {
            // aluminum
            event.remove({ id: "createmetallurgy:melting/aluminum/raw_crushed"});
            /*event.custom({
                "type": "createmetallurgy:melting",
                "heat_requirement": "heated",
                "ingredients": [
                    {
                        "item": "create:crushed_raw_aluminum"
                    }
                ],
                "processing_time": 48,
                "results": [
                    {
                        "amount": 90,
                        "id": "createmetallurgy:molten_aluminum"
                    },
                    {
                        "amount": 45,
                        "id": "tfmg:molten_slag"
                    }
                ]
            });*/

            event.remove({ id: "createmetallurgy:melting/aluminum/raw_material"});
            /*event.custom({
                "neoforge:conditions": [
                    {
                        "type": "neoforge:not",
                        "value": {
                            "type": "neoforge:tag_empty",
                            "tag": "c:raw_materials/aluminum"
                        }
                    }
                ],
                "type": "createmetallurgy:melting",
                "heat_requirement": "heated",
                "ingredients": [
                    {
                        "tag": "c:raw_materials/aluminum"
                    }
                ],
                "processing_time": 40,
                "results": [
                    {
                        "amount": 90,
                        "id": "createmetallurgy:molten_aluminum"
                    },
                    {
                        "amount": 45,
                        "id": "tfmg:molten_slag"
                    }
                ]
            });*/

            // brass
            event.remove({ id: "createmetallurgy:melting/brass/raw_material"});
            /*event.custom({
                "neoforge:conditions": [
                    {
                        "type": "neoforge:not",
                        "value": {
                            "type": "neoforge:tag_empty",
                            "tag": "c:raw_materials/brass"
                        }
                    }
                ],
                "type": "createmetallurgy:melting",
                "heat_requirement": "heated",
                "ingredients": [
                    {
                        "tag": "c:raw_materials/brass"
                    }
                ],
                "processing_time": 40,
                "results": [
                    {
                        "amount": 90,
                        "id": "createmetallurgy:molten_brass"
                    },
                    {
                        "amount": 45,
                        "id": "tfmg:molten_slag"
                    }
                ]
            });*/

            // bronze
            event.remove({ id: "createmetallurgy:melting/bronze/raw_material"});
            /*event.custom({
                "neoforge:conditions": [
                    {
                        "type": "neoforge:not",
                        "value": {
                            "type": "neoforge:tag_empty",
                            "tag": "c:raw_materials/bronze"
                        }
                    }
                ],
                "type": "createmetallurgy:melting",
                "heat_requirement": "heated",
                "ingredients": [
                    {
                        "tag": "c:raw_materials/bronze"
                    }
                ],
                "processing_time": 40,
                "results": [
                    {
                        "amount": 90,
                        "id": "createmetallurgy:molten_bronze"
                    },
                    {
                        "amount": 45,
                        "id": "tfmg:molten_slag"
                    }
                ]
            });*/

            // constantan
            event.remove({ id: "createmetallurgy:melting/constantan/raw_material"});
            /*event.custom({
                "neoforge:conditions": [
                    {
                        "type": "neoforge:not",
                        "value": {
                            "type": "neoforge:tag_empty",
                            "tag": "c:raw_materials/constantan"
                        }
                    }
                ],
                "type": "createmetallurgy:melting",
                "heat_requirement": "heated",
                "ingredients": [
                    {
                        "tag": "c:raw_materials/constantan"
                    }
                ],
                "processing_time": 40,
                "results": [
                    {
                        "amount": 90,
                        "id": "createmetallurgy:molten_constantan"
                    },
                    {
                        "amount": 45,
                        "id": "tfmg:molten_slag"
                    }
                ]
            });*/

            // copper
            event.remove({ id: "createmetallurgy:melting/copper/raw_crushed"});
            event.custom({
                "type": "createmetallurgy:melting",
                "heat_requirement": "heated",
                "ingredients": [
                    {
                        "item": "create:crushed_raw_copper"
                    }
                ],
                "processing_time": 48,
                "results": [
                    {
                        "amount": 90,
                        "id": "createmetallurgy:molten_copper"
                    },
                    {
                        "amount": 45,
                        "id": "tfmg:molten_slag"
                    }
                ]
            });

            event.remove({ id: "createmetallurgy:melting/copper/raw_material"});
            event.custom({
                "neoforge:conditions": [
                    {
                        "type": "neoforge:not",
                        "value": {
                            "type": "neoforge:tag_empty",
                            "tag": "c:raw_materials/copper"
                        }
                    }
                ],
                "type": "createmetallurgy:melting",
                "heat_requirement": "heated",
                "ingredients": [
                    {
                        "tag": "c:raw_materials/copper"
                    }
                ],
                "processing_time": 40,
                "results": [
                    {
                        "amount": 90,
                        "id": "createmetallurgy:molten_copper"
                    },
                    {
                        "amount": 45,
                        "id": "tfmg:molten_slag"
                    }
                ]
            });

            // electrum
            event.remove({ id: "createmetallurgy:melting/electrum/raw_material"});
            /*event.custom({
                "neoforge:conditions": [
                    {
                        "type": "neoforge:not",
                        "value": {
                            "type": "neoforge:tag_empty",
                            "tag": "c:raw_materials/electrum"
                        }
                    }
                ],
                "type": "createmetallurgy:melting",
                "heat_requirement": "heated",
                "ingredients": [
                    {
                        "tag": "c:raw_materials/electrum"
                    }
                ],
                "processing_time": 40,
                "results": [
                    {
                        "amount": 90,
                        "id": "createmetallurgy:molten_electrum"
                    },
                    {
                        "amount": 45,
                        "id": "tfmg:molten_slag"
                    }
                ]
            });*/

            // gold
            event.remove({ id: "createmetallurgy:melting/gold/raw_crushed"});
            event.custom({
                "type": "createmetallurgy:melting",
                "heat_requirement": "heated",
                "ingredients": [
                    {
                        "item": "create:crushed_raw_gold"
                    }
                ],
                "processing_time": 48,
                "results": [
                    {
                        "amount": 90,
                        "id": "createmetallurgy:molten_gold"
                    },
                    {
                        "amount": 45,
                        "id": "tfmg:molten_slag"
                    }
                ]
            });

            event.remove({ id: "createmetallurgy:melting/gold/raw_material"});
            event.custom({
                "neoforge:conditions": [
                    {
                        "type": "neoforge:not",
                        "value": {
                            "type": "neoforge:tag_empty",
                            "tag": "c:raw_materials/gold"
                        }
                    }
                ],
                "type": "createmetallurgy:melting",
                "heat_requirement": "heated",
                "ingredients": [
                    {
                        "tag": "c:raw_materials/gold"
                    }
                ],
                "processing_time": 40,
                "results": [
                    {
                        "amount": 90,
                        "id": "createmetallurgy:molten_gold"
                    },
                    {
                        "amount": 45,
                        "id": "tfmg:molten_slag"
                    }
                ]
            });

            // invar
            event.remove({ id: "createmetallurgy:melting/invar/raw_material"});
            /*event.custom({
                "neoforge:conditions": [
                    {
                        "type": "neoforge:not",
                        "value": {
                            "type": "neoforge:tag_empty",
                            "tag": "c:raw_materials/invar"
                        }
                    }
                ],
                "type": "createmetallurgy:melting",
                "heat_requirement": "heated",
                "ingredients": [
                    {
                        "tag": "c:raw_materials/invar"
                    }
                ],
                "processing_time": 40,
                "results": [
                    {
                        "amount": 90,
                        "id": "createmetallurgy:molten_invar"
                    },
                    {
                        "amount": 45,
                        "id": "tfmg:molten_slag"
                    }
                ]
            });*/

            // iron
            event.remove({ id: "createmetallurgy:melting/iron/raw_crushed"});
            event.custom({
                "type": "createmetallurgy:melting",
                "heat_requirement": "heated",
                "ingredients": [
                    {
                        "item": "create:crushed_raw_iron"
                    }
                ],
                "processing_time": 48,
                "results": [
                    {
                        "amount": 90,
                        "id": "createmetallurgy:molten_iron"
                    },
                    {
                        "amount": 45,
                        "id": "tfmg:molten_slag"
                    }
                ]
            });

            event.remove({ id: "createmetallurgy:melting/iron/raw_material"});
            event.custom({
                "neoforge:conditions": [
                    {
                        "type": "neoforge:not",
                        "value": {
                            "type": "neoforge:tag_empty",
                            "tag": "c:raw_materials/iron"
                        }
                    }
                ],
                "type": "createmetallurgy:melting",
                "heat_requirement": "heated",
                "ingredients": [
                    {
                        "tag": "c:raw_materials/iron"
                    }
                ],
                "processing_time": 40,
                "results": [
                    {
                        "amount": 90,
                        "id": "createmetallurgy:molten_iron"
                    },
                    {
                        "amount": 45,
                        "id": "tfmg:molten_slag"
                    }
                ]
            });

            // lead
            event.remove({ id: "createmetallurgy:melting/lead/raw_crushed"});
            event.custom({
                "type": "createmetallurgy:melting",
                "heat_requirement": "heated",
                "ingredients": [
                    {
                        "item": "create:crushed_raw_lead"
                    }
                ],
                "processing_time": 48,
                "results": [
                    {
                        "amount": 90,
                        "id": "createmetallurgy:molten_lead"
                    },
                    {
                        "amount": 45,
                        "id": "tfmg:molten_slag"
                    }
                ]
            });

            event.remove({ id: "createmetallurgy:melting/lead/raw_material"});
            event.custom({
                "neoforge:conditions": [
                    {
                        "type": "neoforge:not",
                        "value": {
                            "type": "neoforge:tag_empty",
                            "tag": "c:raw_materials/lead"
                        }
                    }
                ],
                "type": "createmetallurgy:melting",
                "heat_requirement": "heated",
                "ingredients": [
                    {
                        "tag": "c:raw_materials/lead"
                    }
                ],
                "processing_time": 40,
                "results": [
                    {
                        "amount": 90,
                        "id": "createmetallurgy:molten_lead"
                    },
                    {
                        "amount": 45,
                        "id": "tfmg:molten_slag"
                    }
                ]
            });

            // lithium
            event.remove({ id: "createmetallurgy:melting/lead/raw_crushed"});
            event.custom({
                "type": "createmetallurgy:melting",
                "heat_requirement": "heated",
                "ingredients": [
                    {
                        "item": "tfmg:crushed_raw_lithium"
                    }
                ],
                "processing_time": 48,
                "results": [
                    {
                        "amount": 90,
                        "id": "createmetallurgy:molten_lithium"
                    },
                    {
                        "amount": 45,
                        "id": "tfmg:molten_slag"
                    }
                ]
            });

            event.remove({ id: "createmetallurgy:melting/lithium/raw_material"});
            event.custom({
                "neoforge:conditions": [
                    {
                        "type": "neoforge:not",
                        "value": {
                            "type": "neoforge:tag_empty",
                            "tag": "c:raw_materials/lithium"
                        }
                    }
                ],
                "type": "createmetallurgy:melting",
                "heat_requirement": "heated",
                "ingredients": [
                    {
                        "tag": "c:raw_materials/lithium"
                    }
                ],
                "processing_time": 40,
                "results": [
                    {
                        "amount": 90,
                        "id": "createmetallurgy:molten_lithium"
                    },
                    {
                        "amount": 45,
                        "id": "tfmg:molten_slag"
                    }
                ]
            });

            // necromium
            event.remove({ id: "createmetallurgy:melting/necromium/raw_material"});
            /*event.custom({
                "neoforge:conditions": [
                    {
                        "type": "neoforge:not",
                        "value": {
                            "type": "neoforge:tag_empty",
                            "tag": "c:raw_materials/necromium"
                        }
                    }
                ],
                "type": "createmetallurgy:melting",
                "heat_requirement": "superheated",
                "ingredients": [
                    {
                        "tag": "c:raw_materials/necromium"
                    }
                ],
                "processing_time": 40,
                "results": [
                    {
                        "amount": 90,
                        "id": "createmetallurgy:molten_necromium"
                    },
                    {
                        "amount": 45,
                        "id": "tfmg:molten_slag"
                    }
                ]
            });*/

            // netherite
            event.remove({ id: "createmetallurgy:melting/netherite/raw_material"});
            /*event.custom({
                "neoforge:conditions": [
                    {
                        "type": "neoforge:not",
                        "value": {
                            "type": "neoforge:tag_empty",
                            "tag": "c:raw_materials/netherite"
                        }
                    }
                ],
                "type": "createmetallurgy:melting",
                "heat_requirement": "superheated",
                "ingredients": [
                    {
                        "tag": "c:raw_materials/netherite"
                    }
                ],
                "processing_time": 40,
                "results": [
                    {
                        "amount": 90,
                        "id": "createmetallurgy:molten_netherite"
                    },
                    {
                        "amount": 45,
                        "id": "tfmg:molten_slag"
                    }
                ]
            });*/

            // nickel
            event.remove({ id: "createmetallurgy:melting/nickel/raw_crushed"});
            event.custom({
                "type": "createmetallurgy:melting",
                "heat_requirement": "heated",
                "ingredients": [
                    {
                        "item": "create:crushed_raw_nickel"
                    }
                ],
                "processing_time": 48,
                "results": [
                    {
                        "amount": 90,
                        "id": "createmetallurgy:molten_nickel"
                    },
                    {
                        "amount": 45,
                        "id": "tfmg:molten_slag"
                    }
                ]
            });

            event.remove({ id: "createmetallurgy:melting/nickel/raw_material"});
            event.custom({
                "neoforge:conditions": [
                    {
                        "type": "neoforge:not",
                        "value": {
                            "type": "neoforge:tag_empty",
                            "tag": "c:raw_materials/nickel"
                        }
                    }
                ],
                "type": "createmetallurgy:melting",
                "heat_requirement": "heated",
                "ingredients": [
                    {
                        "tag": "c:raw_materials/nickel"
                    }
                ],
                "processing_time": 40,
                "results": [
                    {
                        "amount": 90,
                        "id": "createmetallurgy:molten_nickel"
                    },
                    {
                        "amount": 45,
                        "id": "tfmg:molten_slag"
                    }
                ]
            });

            // obdurium
            event.remove({ id: "createmetallurgy:melting/obdurium/raw_material"});
            /*event.custom({
                "neoforge:conditions": [
                    {
                    "type": "neoforge:not",
                        "value": {
                            "type": "neoforge:tag_empty",
                            "tag": "c:raw_materials/obdurium"
                        }
                    }
                ],
                "type": "createmetallurgy:melting",
                "heat_requirement": "superheated",
                "ingredients": [
                    {
                        "tag": "c:raw_materials/obdurium"
                    }
                ],
                "processing_time": 40,
                "results": [
                    {
                        "amount": 90,
                        "id": "createmetallurgy:molten_obdurium"
                    },
                    {
                        "amount": 45,
                        "id": "tfmg:molten_slag"
                    }
                ]
            });*/

            // osmium
            event.remove({ id: "createmetallurgy:melting/osmium/raw_crushed"});
            /*event.custom({
                "type": "createmetallurgy:melting",
                "heat_requirement": "superheated",
                "ingredients": [
                    {
                        "item": "create:crushed_raw_osmium"
                    }
                ],
                "processing_time": 48,
                "results": [
                    {
                        "amount": 90,
                        "id": "createmetallurgy:molten_osmium"
                    },
                    {
                        "amount": 45,
                        "id": "tfmg:molten_slag"
                    }
                ]
            });*/

            event.remove({ id: "createmetallurgy:melting/osmium/raw_material"});
            /*event.custom({
                "neoforge:conditions": [
                    {
                    "type": "neoforge:not",
                        "value": {
                            "type": "neoforge:tag_empty",
                            "tag": "c:raw_materials/osmium"
                        }
                    }
                ],
                "type": "createmetallurgy:melting",
                "heat_requirement": "superheated",
                "ingredients": [
                    {
                        "tag": "c:raw_materials/osmium"
                    }
                ],
                "processing_time": 40,
                "results": [
                    {
                        "amount": 90,
                        "id": "createmetallurgy:molten_osmium"
                    },
                    {
                        "amount": 45,
                        "id": "tfmg:molten_slag"
                    }
                ]
            });*/

            // silver
            event.remove({ id: "createmetallurgy:melting/silver/raw_crushed"});
            /*event.custom({
                "type": "createmetallurgy:melting",
                "heat_requirement": "heated",
                "ingredients": [
                    {
                        "item": "create:crushed_raw_silver"
                    }
                ],
                "processing_time": 48,
                "results": [
                    {
                        "amount": 90,
                        "id": "createmetallurgy:molten_silver"
                    },
                    {
                        "amount": 45,
                        "id": "tfmg:molten_slag"
                    }
                ]
            });*/

            event.remove({ id: "createmetallurgy:melting/silver/raw_material"});
            /*event.custom({
                "neoforge:conditions": [
                    {
                        "type": "neoforge:not",
                        "value": {
                            "type": "neoforge:tag_empty",
                            "tag": "c:raw_materials/silver"
                        }
                    }
                ],
                "type": "createmetallurgy:melting",
                "heat_requirement": "heated",
                "ingredients": [
                    {
                        "tag": "c:raw_materials/silver"
                    }
                ],
                "processing_time": 40,
                "results": [
                    {
                        "amount": 90,
                        "id": "createmetallurgy:molten_silver"
                    },
                    {
                        "amount": 45,
                        "id": "tfmg:molten_slag"
                    }
                ]
            });*/

            // steel
            event.remove({ id: "createmetallurgy:melting/steel/raw_material"});
            /*event.custom({
                "neoforge:conditions": [
                    {
                        "type": "neoforge:not",
                        "value": {
                            "type": "neoforge:tag_empty",
                            "tag": "c:raw_materials/steel"
                        }
                    }
                ],
                "type": "createmetallurgy:melting",
                "heat_requirement": "heated",
                "ingredients": [
                    {
                        "tag": "c:raw_materials/steel"
                    }
                ],
                "processing_time": 40,
                "results": [
                    {
                        "amount": 90,
                        "id": "createmetallurgy:molten_steel"
                    },
                    {
                        "amount": 45,
                        "id": "tfmg:molten_slag"
                    }
                ]
            });*/

            // tin
            event.remove({ id: "createmetallurgy:melting/tin/raw_crushed"});
            /*event.custom({
                "type": "createmetallurgy:melting",
                "heat_requirement": "heated",
                "ingredients": [
                    {
                        "item": "create:crushed_raw_tin"
                    }
                ],
                "processing_time": 48,
                "results": [
                    {
                        "amount": 90,
                        "id": "createmetallurgy:molten_tin"
                    },
                    {
                        "amount": 45,
                        "id": "tfmg:molten_slag"
                    }
                ]
            });*/

            event.remove({ id: "createmetallurgy:melting/tin/raw_material"});
            /*event.custom({
                "neoforge:conditions": [
                    {
                        "type": "neoforge:not",
                        "value": {
                            "type": "neoforge:tag_empty",
                            "tag": "c:raw_materials/tin"
                        }
                    }
                ],
                "type": "createmetallurgy:melting",
                "heat_requirement": "heated",
                "ingredients": [
                    {
                        "tag": "c:raw_materials/tin"
                    }
                ],
                "processing_time": 40,
                "results": [
                    {
                        "amount": 90,
                        "id": "createmetallurgy:molten_tin"
                    },
                    {
                        "amount": 45,
                        "id": "tfmg:molten_slag"
                    }
                ]
            });*/

            // tungsten
            event.remove({ id: "createmetallurgy:melting/tungsten/raw_crushed"});
            event.custom({
                "type": "createmetallurgy:melting",
                "heat_requirement": "superheated",
                "ingredients": [
                    {
                        "item": "createmetallurgy:crushed_raw_tungsten"
                    }
                ],
                "processing_time": 48,
                "results": [
                    {
                        "amount": 90,
                        "id": "createmetallurgy:molten_tungsten"
                    },
                    {
                        "amount": 45,
                        "id": "tfmg:molten_slag"
                    }
                ]
            });

            event.remove({ id: "createmetallurgy:melting/tungsten/raw_material"});
            event.custom({
                "neoforge:conditions": [
                    {
                        "type": "neoforge:not",
                        "value": {
                            "type": "neoforge:tag_empty",
                            "tag": "c:raw_materials/tungsten"
                        }
                    }
                ],
                "type": "createmetallurgy:melting",
                "heat_requirement": "superheated",
                "ingredients": [
                    {
                        "tag": "c:raw_materials/tungsten"
                    }
                ],
                "processing_time": 40,
                "results": [
                    {
                        "amount": 90,
                        "id": "createmetallurgy:molten_tungsten"
                    },
                    {
                        "amount": 45,
                        "id": "tfmg:molten_slag"
                    }
                ]
            });

            // void_steel
            event.remove({ id: "createmetallurgy:melting/void_steel/raw_material"});
            /*event.custom({
                "neoforge:conditions": [
                    {
                        "type": "neoforge:not",
                        "value": {
                            "type": "neoforge:tag_empty",
                            "tag": "c:raw_materials/void_steel"
                        }
                    }
                ],
                "type": "createmetallurgy:melting",
                "heat_requirement": "superheated",
                "ingredients": [
                    {
                        "tag": "c:raw_materials/void_steel"
                    }
                ],
                "processing_time": 40,
                "results": [
                    {
                        "amount": 90,
                        "id": "createmetallurgy:molten_void_steel"
                    },
                    {
                        "amount": 45,
                        "id": "tfmg:molten_slag"
                    }
                ]
            });*/

            // zinc
            event.remove({ id: "createmetallurgy:melting/zinc/raw_crushed"});
            event.custom({
                "type": "createmetallurgy:melting",
                "heat_requirement": "heated",
                "ingredients": [
                    {
                        "item": "create:crushed_raw_zinc"
                    }
                ],
                "processing_time": 48,
                "results": [
                    {
                        "amount": 90,
                        "id": "createmetallurgy:molten_zinc"
                    },
                    {
                        "amount": 45,
                        "id": "tfmg:molten_slag"
                    }
                ]
            });

            event.remove({ id: "createmetallurgy:melting/zinc/raw_material"});
            event.custom({
                "neoforge:conditions": [
                    {
                        "type": "neoforge:not",
                        "value": {
                            "type": "neoforge:tag_empty",
                            "tag": "c:raw_materials/zinc"
                        }
                    }
                ],
                "type": "createmetallurgy:melting",
                "heat_requirement": "heated",
                "ingredients": [
                    {
                        "tag": "c:raw_materials/zinc"
                    }
                ],
                "processing_time": 40,
                "results": [
                    {
                        "amount": 90,
                        "id": "createmetallurgy:molten_zinc"
                    },
                    {
                        "amount": 45,
                        "id": "tfmg:molten_slag"
                    }
                ]
            });
        }
    }

    /////////////////////////////
    // Misc: Metallurgy Bronze //
    /////////////////////////////

    {
        ////// means
        //// bulk melting
        // block
        event.remove({ id: "createmetallurgy:bulk_melting/bronze/block" });
        event.custom({
            "neoforge:conditions": [
                {
                "type": "neoforge:not",
                    "value": {
                        "type": "neoforge:tag_empty",
                        "tag": "c:storage_blocks/bronze"
                    }
                }
            ],
            "type": "createmetallurgy:bulk_melting",
            "ingredients": [
                {
                    "tag": "c:storage_blocks/bronze"
                }
            ],
            "minHeatRequirement": 5,
            "processing_time": 224,
            "results": [
                {
                    "amount": 810,
                    "id": "createbigcannons:molten_bronze"
                }
            ]
        }); 

        //// foundry melting
        // ingot
        event.remove({ id: "createmetallurgy:melting/bronze/ingot"});
        event.custom({
            "neoforge:conditions": [
                {
                "type": "neoforge:not",
                    "value": {
                        "type": "neoforge:tag_empty",
                        "tag": "c:ingots/bronze"
                    }
                }
            ],
            "type": "createmetallurgy:melting",
            "heat_requirement": "heated",
            "ingredients": [
                {
                    "tag": "c:ingots/bronze"
                }
            ],
            "processing_time": 40,
            "results": [
                {
                    "amount": 90,
                    "id": "createbigcannons:molten_bronze"
                }
            ]
        });
        
        // nugget
        event.remove({ id: "createmetallurgy:melting/bronze/nugget"});
        event.custom({
            "neoforge:conditions": [
                {
                "type": "neoforge:not",
                    "value": {
                        "type": "neoforge:tag_empty",
                        "tag": "c:nuggets/bronze"
                    }
                }
            ],
            "type": "createmetallurgy:melting",
            "heat_requirement": "heated",
            "ingredients": [
                {
                    "tag": "c:nuggets/bronze"
                }
            ],
            "processing_time": 4,
            "results": [
                {
                    "amount": 10,
                    "id": "createbigcannons:molten_bronze"
                }
            ]
        });

        //// ends
        event.remove({ id: "createmetallurgy:casting_in_basin/bronze/block" });
        event.remove({ id: "createmetallurgy:casting_in_table/bronze/ingot" });
        event.remove({ id: "createmetallurgy:casting_in_table/bronze/nugget" });
    }

    /////////////////////////////
    // Ensure Melt/Cast Parity //
    /////////////////////////////
    {
        // misc other recipe removals
        // TODO: sort into above areas
        event.remove({ id: "createmetallurgy:casting_in_table/steel/nugget" });
        event.remove({ id: "createmetallurgy:casting_in_table/steel/plate" });
        event.remove({ id: "createmetallurgy:casting_in_basin/aluminum/block" });
        event.remove({ id: "createmetallurgy:casting_in_table/aluminum/ingot" });
        event.remove({ id: "createmetallurgy:casting_in_table/aluminum/plate" });
        event.remove({ id: "createmetallurgy:casting_in_table/aluminum/nugget" });
        event.remove({ id: "createmetallurgy:casting_in_basin/nickel/block" });
        event.remove({ id: "createmetallurgy:casting_in_table/nickel/ingot" });
        event.remove({ id: "createmetallurgy:casting_in_table/nickel/plate" });
        event.remove({ id: "createmetallurgy:casting_in_table/nickel/nugget" });
        event.remove({ id: "createmetallurgy:casting_in_basin/lead/block" });
        event.remove({ id: "createmetallurgy:casting_in_table/lead/ingot" });
        event.remove({ id: "createmetallurgy:casting_in_table/lead/plate" });
        event.remove({ id: "createmetallurgy:casting_in_table/lead/nugget" });
        event.remove({ id: "createmetallurgy:casting_in_basin/constantan/block" });
        event.remove({ id: "createmetallurgy:casting_in_table/constantan/ingot" });
        event.remove({ id: "createmetallurgy:casting_in_table/constantan/plate" });
        event.remove({ id: "createmetallurgy:casting_in_table/constantan/nugget" });
        

        // verify file and hide on success
        console.log("SEARCHME Moltens");
        if (moltensToStandardize) {
            moltensToStandardize.forEach(itemId => {
                try {
                    var item_short_name = itemId.substring(itemId.indexOf("molten_") + 7)
                    var recipe_exists = false;
                    var target_recipe = "";
                    var tag_exists = false

                    // CBC Basin Melting
                    {   
                        // block
                        recipe_exists = false;
                        target_recipe = "createbigcannons:melting/melt_" + item_short_name +"_block";
                        event.forEachRecipe({ id: target_recipe }, r => { recipe_exists = true })
                        console.log(recipe_exists);
                        if (!recipe_exists) {
                            event.custom({
                                "neoforge:conditions": [
                                    {
                                        "type": "neoforge:not",
                                        "value": {
                                            "type": "neoforge:tag_empty",
                                            "tag": ("c:storage_blocks/" + item_short_name)
                                        }
                                    }
                                ],
                                "type": "createbigcannons:melting",
                                "heat_requirement": "heated",
                                "ingredients": [
                                    {
                                        "tag": ("c:storage_blocks/" + item_short_name)
                                    }
                                ],
                                "processing_time": 1620,
                                "results": [
                                    {
                                        "amount": 810,
                                        "id": itemId
                                    }
                                ]
                            });
                        } else {
                            console.log("Recipe " + target_recipe + " already exists, skipping standardization")
                        }

                        // ingot
                        recipe_exists = false;
                        target_recipe = "createbigcannons:melting/melt_" + item_short_name +"_ingot";
                        event.forEachRecipe({ id: target_recipe }, r => { recipe_exists = true })
                        if (!recipe_exists) {
                            event.custom({
                                "neoforge:conditions": [
                                    {
                                        type: "neoforge:not",
                                        value: {
                                            type: "neoforge:tag_empty",
                                            tag: ("c:ingots/" + item_short_name)
                                        }
                                    }
                                ],
                                type: "createbigcannons:melting",
                                heat_requirement: "heated",
                                ingredients: [
                                    {
                                        tag: ("c:ingots/" + item_short_name)
                                    }
                                ],
                                processing_time: 180,
                                results: [
                                    {
                                        amount: 90,
                                        id: itemId
                                    }
                                ]
                            });
                        } else {
                            console.log("Recipe " + target_recipe + " already exists, skipping standardization")
                        }

                        // nugget
                        recipe_exists = false;
                        target_recipe = "createbigcannons:melting/melt_" + item_short_name +"_nugget";
                        event.forEachRecipe({ id: target_recipe }, r => { recipe_exists = true })
                        if (!recipe_exists) {
                            event.custom({
                                "neoforge:conditions": [
                                    {
                                        type: "neoforge:not",
                                        value: {
                                            type: "neoforge:tag_empty",
                                            tag: ("c:nuggets/" + item_short_name)
                                        }
                                    }
                                ],
                                type: "createbigcannons:melting",
                                heat_requirement: "heated",
                                ingredients: [
                                    {
                                        tag: ("c:nuggets/" + item_short_name)
                                    }
                                ],
                                processing_time: 20,
                                results: [
                                    {
                                        amount: 10,
                                        id: itemId
                                    }
                                ]
                            });
                        } else {
                            console.log("Recipe " + target_recipe + " already exists, skipping standardization")
                        }

                        // plate
                        recipe_exists = false;
                        target_recipe = "createbigcannons:melting/melt_" + item_short_name +"_plate";
                        event.forEachRecipe({ id: target_recipe }, r => { recipe_exists = true })
                        if (!recipe_exists) {
                            event.custom({
                                "neoforge:conditions": [
                                    {
                                        type: "neoforge:not",
                                        value: {
                                            type: "neoforge:tag_empty",
                                            tag: ("c:plates/" + item_short_name)
                                        }
                                    }
                                ],
                                type: "createbigcannons:melting",
                                heat_requirement: "heated",
                                ingredients: [
                                    {
                                        tag: ("c:plates/" + item_short_name)
                                    }
                                ],
                                processing_time: 180,
                                results: [
                                    {
                                        amount: 90,
                                        id: itemId
                                    }
                                ]
                            });
                        } else {
                            console.log("Recipe " + target_recipe + " already exists, skipping standardization")
                        }
                    }

                    // CM Basin Casting
                    {
                        // block
                        recipe_exists = false;
                        target_recipe = "createmetallurgy:casting_in_basin/" + item_short_name +"/block";
                        event.forEachRecipe({ id: target_recipe }, r => { recipe_exists = true })
                        console.log(recipe_exists);
                        if (!recipe_exists && itemId != "tfmg:molten_slag") {
                            event.custom({
                                "neoforge:conditions": [
                                    {
                                    "type": "neoforge:not",
                                    "value": {
                                        "type": "neoforge:tag_empty",
                                        "tag": ("c:storage_blocks/" + item_short_name)
                                    }
                                    }
                                ],
                                "type": "createmetallurgy:casting_in_basin",
                                "ingredients": [
                                    {
                                    "type": "neoforge:single",
                                    "amount": 810,
                                    "fluid": itemId
                                    }
                                ],
                                "processing_time": 480,
                                "result": {
                                    "tag": ("c:storage_blocks/" + item_short_name)
                                }
                            });
                        } else {
                            console.log("Recipe " + target_recipe + " already exists, skipping standardization")
                        }
                    }

                    // CM Table Casting 
                    {
                        // ingot
                        recipe_exists = false;
                        target_recipe = "createmetallurgy:casting_in_table/" + item_short_name + "/ingot";
                        event.forEachRecipe({ id: target_recipe }, r => { recipe_exists = true })
                        console.log(recipe_exists);
                        if (!recipe_exists) {
                            event.custom({
                                "neoforge:conditions": [
                                    {
                                        "type": "neoforge:not",
                                        "value": {
                                            "type": "neoforge:tag_empty",
                                            "tag": ("c:ingots/" + item_short_name)
                                        }
                                    }
                                ],
                                "type": "createmetallurgy:casting_in_table",
                                "ingredients": [
                                    {
                                        "type": "neoforge:single",
                                        "amount": 90,
                                        "fluid": itemId
                                    },
                                    {
                                        "item": "createmetallurgy:graphite_ingot_mold"
                                    }
                                ],
                                "processing_time": 60,
                                "result": {
                                    "tag": ("c:ingots/" + item_short_name)
                                }
                            });
                        } else {
                            console.log("Recipe " + target_recipe + " already exists, skipping standardization")
                        }

                        // nugget
                        recipe_exists = false;
                        target_recipe = "createmetallurgy:casting_in_table/" + item_short_name + "/nugget";
                        event.forEachRecipe({ id: target_recipe }, r => { recipe_exists = true })
                        console.log(recipe_exists);
                        if (!recipe_exists) {
                            event.custom({
                                "neoforge:conditions": [
                                    {
                                        "type": "neoforge:not",
                                        "value": {
                                            "type": "neoforge:tag_empty",
                                            "tag": ("c:nuggets/" + item_short_name)
                                        }
                                    }
                                ],
                                "type": "createmetallurgy:casting_in_table",
                                "ingredients": [
                                    {
                                        "type": "neoforge:single",
                                        "amount": 10,
                                        "fluid": itemId
                                    },
                                    {
                                        "item": "createmetallurgy:graphite_nugget_mold"
                                    }
                                ],
                                "processing_time": 6,
                                "result": {
                                    "tag": ("c:nuggets/" + item_short_name)
                                }
                            });
                        } else {
                            console.log("Recipe " + target_recipe + " already exists, skipping standardization")
                        }

                        // plate
                        recipe_exists = false;
                        target_recipe = "createmetallurgy:casting_in_table/" + item_short_name + "/plate";
                        event.forEachRecipe({ id: target_recipe }, r => { recipe_exists = true })
                        console.log(recipe_exists);
                        if (!recipe_exists) {
                            event.custom({
                                "neoforge:conditions": [
                                    {
                                        "type": "neoforge:not",
                                        "value": {
                                            "type": "neoforge:tag_empty",
                                            "tag": ("c:plates/" + item_short_name)
                                        }
                                    }
                                ],
                                "type": "createmetallurgy:casting_in_table",
                                "ingredients": [
                                    {
                                        "type": "neoforge:single",
                                        "amount": 90,
                                        "fluid": itemId
                                    },
                                    {
                                        "item": "createmetallurgy:graphite_plate_mold"
                                    }
                                ],
                                "processing_time": 60,
                                "result": {
                                    "tag": ("c:plates/" + item_short_name)
                                }
                            });
                        } else {
                            console.log("Recipe " + target_recipe + " already exists, skipping standardization")
                        }
                    }

                    // TFMG Casting
                    {
                        var ingot_ownership = {
                            "iron": "minecraft",
                            "copper": "minecraft",
                            "gold": "minecraft",
                            "netherite": "minecraft",
                            "bronze": "createbigcannons",
                            "nethersteel": "createbigcannons",
                            "zinc": "create",
                            "brass": "create",
                            "obdurium": "createmetallurgy",
                            "tungsten": "createmetallurgy",
                            "neptunium": "aquaculture",
                            "steel": "tfmg",
                            "cast_iron": "tfmg",
                            "aluminum": "tfmg",
                            "lead": "tfmg",
                            "nickel": "tfmg",
                            "constantan": "tfmg",
                            "lithium": "tfmg",
                            "silicon": "tfmg",
                            "magnetic_alloy": "tfmg"
                        }; // necessary because this casting recipe doesn't use tags, so proper ingot IDs are checked out of here
                        
                        // ingot
                        recipe_exists = false;
                        target_recipe = "tfmg:casting/" + item_short_name;
                        event.forEachRecipe({ id: target_recipe }, r => { recipe_exists = true })
                        console.log(recipe_exists);
                        if (!recipe_exists) {
                            event.custom({
                                "type": "tfmg:casting",
                                "ingredients": [
                                    {
                                        "type": "neoforge:single",
                                        "amount": 144,
                                        "fluid": itemId
                                    }
                                ],
                                "processing_time": 200,
                                "results": [
                                    {
                                        "id": (ingot_ownership[item_short_name] + ":" + item_short_name + "_ingot") 
                                    }
                                ]
                            });
                        } else {
                            console.log("Recipe " + target_recipe + " already exists, skipping standardization")
                        }
                    }

                    // CM Bulk Melting
                    {
                        // block
                        recipe_exists = false;
                        target_recipe = "createmetallurgy:bulk_melting/" + item_short_name + "/block";
                        event.forEachRecipe({ id: target_recipe }, r => { recipe_exists = true })
                        console.log(recipe_exists);
                        if (!recipe_exists) {
                            event.custom({
                                "neoforge:conditions": [
                                    {
                                        "type": "neoforge:not",
                                        "value": {
                                            "type": "neoforge:tag_empty",
                                            "tag": ("c:storage_blocks/" + item_short_name)
                                        }
                                    }
                                ],
                                "type": "createmetallurgy:bulk_melting",
                                "ingredients": [
                                    {
                                        "tag": ("c:storage_blocks/" + item_short_name)
                                    }
                                ],
                                "minHeatRequirement": 5,
                                "processing_time": 224,
                                "results": [
                                    {
                                        "amount": 810,
                                        "id": itemId
                                    }
                                ]
                            });
                        } else {
                            console.log("Recipe " + target_recipe + " already exists, skipping standardization")
                        }

                        // none for raw ore storage block as all are already covered
                    }

                    // CM Foundry Melting
                    {
                        // dirty dust
                        recipe_exists = false;
                        target_recipe = "createmetallurgy:melting/" + item_short_name + "/dirty_dust";
                        event.forEachRecipe({ id: target_recipe }, r => { recipe_exists = true });
                        tag_exists = !Ingredient.of("#c:dirty_dusts/" + item_short_name).getItemIds().contains("minecraft:barrier");
                        console.log(recipe_exists);
                        if (!recipe_exists && tag_exists) {
                            event.custom({
                                "neoforge:conditions": [
                                    {
                                    "type": "neoforge:not",
                                        "value": {
                                            "type": "neoforge:tag_empty",
                                            "tag": ("c:dirty_dusts/" + item_short_name)
                                        }
                                    }
                                ],
                                "type": "createmetallurgy:melting",
                                "heat_requirement": "heated",
                                "ingredients": [
                                    {
                                        "tag": ("c:dirty_dusts/" + item_short_name)
                                    }
                                ],
                                "processing_time": 30,
                                "results": [
                                    {
                                        "amount": 90,
                                        "id": itemId
                                    },
                                    {
                                        "amount": 30,
                                        "id": "createmetallurgy:molten_slag"
                                    }
                                ]
                        });
                        } else {
                            console.log("Recipe " + target_recipe + " already exists, skipping standardization")
                        }

                        // dust
                        recipe_exists = false;
                        target_recipe = "createmetallurgy:melting/" + item_short_name + "/dusts";
                        event.forEachRecipe({ id: target_recipe }, r => { recipe_exists = true });
                        tag_exists = !Ingredient.of("#c:dusts/" + item_short_name).getItemIds().contains("minecraft:barrier");
                        console.log(recipe_exists);
                        if (!recipe_exists && tag_exists) {
                            event.custom({
                                "neoforge:conditions": [
                                    {
                                    "type": "neoforge:not",
                                        "value": {
                                            "type": "neoforge:tag_empty",
                                            "tag": ("c:dusts/" + item_short_name)
                                        }
                                    }
                                ],
                                "type": "createmetallurgy:melting",
                                "heat_requirement": "heated",
                                "ingredients": [
                                    {
                                        "tag": ("c:dusts/" + item_short_name)
                                    }
                                ],
                                "processing_time": 20,
                                "results": [
                                    {
                                        "amount": 90,
                                        "id": itemId
                                    }
                                ]
                        });
                        } else {
                            console.log("Recipe " + target_recipe + " already exists, skipping standardization")
                        }

                        // ingot
                        recipe_exists = false;
                        target_recipe = "createmetallurgy:melting/" + item_short_name + "/ingots";
                        event.forEachRecipe({ id: target_recipe }, r => { recipe_exists = true });
                        tag_exists = !Ingredient.of("#c:ingots/" + item_short_name).getItemIds().contains("minecraft:barrier");
                        console.log(recipe_exists);
                        if (!recipe_exists && tag_exists) {
                            event.custom({
                                "neoforge:conditions": [
                                    {
                                    "type": "neoforge:not",
                                        "value": {
                                            "type": "neoforge:tag_empty",
                                            "tag": ("c:ingots/" + item_short_name)
                                        }
                                    }
                                ],
                                "type": "createmetallurgy:melting",
                                "heat_requirement": "heated",
                                "ingredients": [
                                    {
                                        "tag": ("c:ingots/" + item_short_name)
                                    }
                                ],
                                "processing_time": 40,
                                "results": [
                                    {
                                        "amount": 90,
                                        "id": itemId
                                    }
                                ]
                        });
                        } else {
                            console.log("Recipe " + target_recipe + " already exists, skipping standardization")
                        }

                        // nugget
                        recipe_exists = false;
                        target_recipe = "createmetallurgy:melting/" + item_short_name + "/nuggets";
                        event.forEachRecipe({ id: target_recipe }, r => { recipe_exists = true });
                        tag_exists = !Ingredient.of("#c:nuggets/" + item_short_name).getItemIds().contains("minecraft:barrier");
                        console.log(recipe_exists);
                        if (!recipe_exists && tag_exists) {
                            event.custom({
                                "neoforge:conditions": [
                                    {
                                    "type": "neoforge:not",
                                        "value": {
                                            "type": "neoforge:tag_empty",
                                            "tag": ("c:nuggets/" + item_short_name)
                                        }
                                    }
                                ],
                                "type": "createmetallurgy:melting",
                                "heat_requirement": "heated",
                                "ingredients": [
                                    {
                                        "tag": ("c:nuggets/" + item_short_name)
                                    }
                                ],
                                "processing_time": 4,
                                "results": [
                                    {
                                        "amount": 10,
                                        "id": itemId
                                    }
                                ]
                        });
                        } else {
                            console.log("Recipe " + target_recipe + " already exists, skipping standardization")
                        }

                        // plate
                        recipe_exists = false;
                        target_recipe = "createmetallurgy:melting/" + item_short_name + "/plates";
                        event.forEachRecipe({ id: target_recipe }, r => { recipe_exists = true });
                        tag_exists = !Ingredient.of("#c:plates/" + item_short_name).getItemIds().contains("minecraft:barrier");
                        console.log(recipe_exists);
                        if (!recipe_exists && tag_exists) {
                            event.custom({
                                "neoforge:conditions": [
                                    {
                                    "type": "neoforge:not",
                                        "value": {
                                            "type": "neoforge:tag_empty",
                                            "tag": ("c:plates/" + item_short_name)
                                        }
                                    }
                                ],
                                "type": "createmetallurgy:melting",
                                "heat_requirement": "heated",
                                "ingredients": [
                                    {
                                        "tag": ("c:plates/" + item_short_name)
                                    }
                                ],
                                "processing_time": 40,
                                "results": [
                                    {
                                        "amount": 90,
                                        "id": itemId
                                    }
                                ]
                        });
                        } else {
                            console.log("Recipe " + target_recipe + " already exists, skipping standardization")
                        }

                        // rod
                        recipe_exists = false;
                        target_recipe = "createmetallurgy:melting/" + item_short_name + "/rods";
                        event.forEachRecipe({ id: target_recipe }, r => { recipe_exists = true });
                        tag_exists = !Ingredient.of("#c:rods/" + item_short_name).getItemIds().contains("minecraft:barrier");
                        console.log(recipe_exists);
                        if (!recipe_exists && tag_exists) {
                            event.custom({
                                "neoforge:conditions": [
                                    {
                                    "type": "neoforge:not",
                                        "value": {
                                            "type": "neoforge:tag_empty",
                                            "tag": ("c:rods/" + item_short_name)
                                        }
                                    }
                                ],
                                "type": "createmetallurgy:melting",
                                "heat_requirement": "heated",
                                "ingredients": [
                                    {
                                        "tag": ("c:rods/" + item_short_name)
                                    }
                                ],
                                "processing_time": 20,
                                "results": [
                                    {
                                        "amount": 45,
                                        "id": itemId
                                    }
                                ]
                        });
                        } else {
                            console.log("Recipe " + target_recipe + " already exists, skipping standardization")
                        }

                        // wire
                        recipe_exists = false;
                        target_recipe = "createmetallurgy:melting/" + item_short_name + "/wires";
                        event.forEachRecipe({ id: target_recipe }, r => { recipe_exists = true });
                        tag_exists = !Ingredient.of("#c:wires/" + item_short_name).getItemIds().contains("minecraft:barrier");
                        console.log(recipe_exists);
                        if (!recipe_exists && tag_exists) {
                            event.custom({
                                "neoforge:conditions": [
                                    {
                                    "type": "neoforge:not",
                                        "value": {
                                            "type": "neoforge:tag_empty",
                                            "tag": ("c:wires/" + item_short_name)
                                        }
                                    }
                                ],
                                "type": "createmetallurgy:melting",
                                "heat_requirement": "heated",
                                "ingredients": [
                                    {
                                        "tag": ("c:wires/" + item_short_name)
                                    }
                                ],
                                "processing_time": 16,
                                "results": [
                                    {
                                        "amount": 45,
                                        "id": itemId
                                    }
                                ]
                        });
                        } else {
                            console.log("Recipe " + target_recipe + " already exists, skipping standardization")
                        }

                        // raw materials/crushed handled in earlier section
                    }
                } catch (e) {
                    console.warn("Failed to server standardize molten " + itemId + ", reason: " + e);
                }
            });
            console.log("KubeJS server finished standardizing moltens from emi_entries_to_hide.json");
        } else {
            console.error("Failed to server standardize emi_entries_to_hide.json or the file is empty!");
        }
    }
})



ServerEvents.tags("fluid", event => {
    const itemsToHideStruct = JsonIO.read('kubejs/data/emi_entries_to_hide.json');
    const itemsToHide = itemsToHideStruct.Fluids;
    console.log(itemsToHide);
    
    // verify file and hide on success
    console.log("SEARCHME Fluids");
    if (itemsToHide) {
        itemsToHide.forEach(itemId => {
            try {
                event.removeAllTagsFrom(itemId);
                event.add('c:hidden_from_recipe_viewers', itemId);
            } catch (e) {
                console.warn("Failed to server tag hide fluid " + itemId + ", reason: " + e);
            }
        });
        console.log("KubeJS server finished tag removing custom-blacklisted fluid from emi_entries_to_hide.json");
    } else {
        console.error("Failed to server load emi_entries_to_hide.json or the file is empty!");
    }

    const moltensToHide = itemsToHideStruct.Moltens;
    if (moltensToHide) {
        moltensToHide.forEach(itemId => {
            try {
                event.removeAllTagsFrom(itemId);
                event.add("create:bottomless/deny", itemId);
            } catch (e) {
                console.warn("Failed to server endless-deny fluid " + itemId + ", reason: " + e);
            }
        });
        console.log("KubeJS server finished tag endless-denying fluid from emi_entries_to_hide.json");
    } else {
        console.error("Failed to server endless-deny emi_entries_to_hide.json or the file is empty!");
    }

    // detag molten steel
    event.remove("c:molten_steel", "createbigcannons:molten_steel");
    event.remove("createbigcannons:molten_metal", "createbigcannons:molten_steel");
    // one idea would be to edit the mod recipes themselves (Add tfmg molten steel to custom tag group then point casting recipes at said different tag group)
    event.remove("createmetallurgy:molten_material", "createmetallurgy:molten_steel");
    event.remove("create:bottomless/deny", "createmetallurgy:molten_steel");
    // detag molten slag
    event.remove("createmetallurgy:molten_material", "createmetallurgy:molten_slag");
    event.remove("create:bottomless/deny", "createmetallurgy:molten_slag");
    // detag molten bronze
    event.remove("create:bottomless/deny", "createmetallurgy:molten_bronze");
})



// hide but don't remove
ServerEvents.tags('item', event => {
    const itemsToHideStruct = JsonIO.read('kubejs/data/emi_entries_to_hide.json');
    const itemsToHide = itemsToHideStruct.Items;
    console.log(itemsToHide);
    
    // verify file and hide on success
    console.log("SEARCHME Items");
    if (itemsToHide) {
        itemsToHide.forEach(itemId => {
            try {
                event.removeAllTagsFrom(itemId);
                event.add("c:hidden_from_recipe_viewers", itemId);
            } catch (e) {
                console.warn("Failed to server tag hide item " + itemId + ", reason: " + e);
            }
        });
        console.log("KubeJS server finished tag removing custom-blacklisted items from emi_entries_to_hide.json");
    } else {
        console.error("Failed to server load emi_entries_to_hide.json or the file is empty!");
    }

    //detag coke
    event.remove("c:storage_blocks", "createmetallurgy:coke_block");
    event.remove("minecraft:coals", "createmetallurgy:coke");
    // misc retagging for better recipe groupings
    event.add("c:storage_blocks", "tfmg:slag_block"); // ensures slag block can be melted in basin
    event.add("c:storage_blocks/slag", "tfmg:slag_block"); // ensures slag block can be melted in basin
    event.add("c:storage_blocks", "createbigcannons:bronze_block"); // ensures bronze can be foundry melted
    event.add("c:ingots", "createbigcannons:bronze_ingot"); // ensures bronze can be foundry melted
    event.add("c:ingots/bronze", "createbigcannons:bronze_ingot"); // ensures bronze can be foundry melted
    event.add("c:nuggets", "createbigcannons:bronze_scrap"); // ensures bronze can be foundry melted
    // event.add("c:storage_blocks/aluminum", "tfmg:aluminum_block");
    // event.add("c:ingots/aluminum", "tfmg:aluminum_ingot");
    // event.add("c:plates/aluminum", "tfmg:aluminum_sheet");
    // event.add("c:nuggets/aluminum", "tfmg:aluminum_nugget");
    //event.add("c:plates/cast_iron", "tfmg:cast_iron_sheet");
    event.add("c:storage_blocks", "createbigcannons:nethersteel_block");

})