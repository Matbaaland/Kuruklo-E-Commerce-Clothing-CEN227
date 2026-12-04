const products = [
    // ust (top)
    {
        id: 1,
        sku: "TSH-001",
        name: "Basic T-Shirt",
        category: "Tops",
        fit: "Regular Fit",
        material: "100% Organic Cotton",
        price: 550,
        colors: ["Black", "Navy", "White", "Beige"],
        sizes: ["XS", "S", "M", "L", "XL", "2XL", "3XL", "4XL"],
        stock: {
            "Black": { "XS": true,  "S": true, "M": true, "L": true, "XL": true,  "2XL": true,  "3XL": true,  "4XL": false },
            "Navy":  { "XS": false, "S": true, "M": true, "L": true, "XL": true,  "2XL": true,  "3XL": false, "4XL": false },
            "White": { "XS": true,  "S": true, "M": true, "L": true, "XL": false, "2XL": true,  "3XL": false, "4XL": true },
            "Beige": { "XS": true,  "S": true, "M": true, "L": true, "XL": true,  "2XL": false, "3XL": true,  "4XL": false }
        },
        images: {
            "Black": "images/basic-tshirt-black.jpg",
            "Navy":  "images/basic-tshirt-navy.jpg",
            "White": "images/basic-tshirt-white.jpg",
            "Beige": "images/basic-tshirt-beige.jpg"
        },
        description: "Breathable basic crewneck t-shirt crafted from 100% organic cotton for everyday comfort."
    },
    {
        id: 2,
        sku: "KNT-002",
        name: "Knit Crewneck Sweater",
        category: "Tops",
        fit: "Regular Fit",
        material: "80% Cotton, 20% Merino Wool",
        price: 1150,
        colors: ["Brown", "Black", "Burgundy"],
        sizes: ["XS", "S", "M", "L", "XL", "2XL", "3XL", "4XL"],
        stock: {
            "Brown":    { "XS": false, "S": true, "M": true, "L": true,  "XL": true,  "2XL": true,  "3XL": true,  "4XL": false },
            "Black":    { "XS": true,  "S": true, "M": true, "L": true,  "XL": true,  "2XL": false, "3XL": false, "4XL": true },
            "Burgundy": { "XS": false, "S": true, "M": true, "L": false, "XL": true,  "2XL": true,  "3XL": false, "4XL": false }
        },
        images: {
            "Brown":    "images/knit-sweater-brown.jpg",
            "Black":    "images/knit-sweater-black.jpg",
            "Burgundy": "images/knit-sweater-burgundy.jpg"
        },
        description: "Knit crewneck sweater with ribbed cuffs and hem, crafted from a soft cotton and merino wool blend."
    },
    {
        id: 3,
        sku: "SWT-003",
        name: "Heavyweight Hoodie",
        category: "Tops",
        fit: "Relaxed Fit",
        material: "85% Cotton, 15% Polyester",
        price: 980,
        colors: ["Pale Pink", "Mustard", "Dark Green", "Indigo"],
        sizes: ["XS", "S", "M", "L", "XL", "2XL", "3XL", "4XL"],
        stock: {
            "Pale Pink":  { "XS": true,  "S": true,  "M": true, "L": true, "XL": false, "2XL": true,  "3XL": true,  "4XL": false },
            "Mustard":    { "XS": false, "S": true,  "M": true, "L": true, "XL": true,  "2XL": false, "3XL": true,  "4XL": false },
            "Dark Green": { "XS": true,  "S": true,  "M": true, "L": true, "XL": true,  "2XL": true,  "3XL": false, "4XL": true },
            "Indigo":     { "XS": true,  "S": false, "M": true, "L": true, "XL": false, "2XL": true,  "3XL": false, "4XL": false }
        },
        images: {
            "Pale Pink":  "images/heavyweight-hoodie-pale-pink.jpg",
            "Mustard":    "images/heavyweight-hoodie-mustard.jpg",
            "Dark Green": "images/heavyweight-hoodie-dark-green.jpg",
            "Indigo":     "images/heavyweight-hoodie-indigo.jpg"
        },
        description: "Brushed fleece-back heavyweight hoodie featuring a cozy hood, ribbed cuffs and hem, and vibrant seasonal colors."
    },

    // alt (bottom)
    {
        id: 4,
        sku: "JGR-004",
        name: "Basic Sweatpants",
        category: "Bottoms",
        fit: "Relaxed Fit",
        material: "80% Cotton, 20% Polyester",
        price: 890,
        colors: ["Black", "Anthracite", "Navy"],
        sizes: ["XS", "S", "M", "L", "XL", "2XL", "3XL", "4XL"],
        stock: {
            "Black":      { "XS": false, "S": true, "M": true,  "L": true, "XL": true, "2XL": true,  "3XL": false, "4XL": false },
            "Anthracite": { "XS": true,  "S": true, "M": false, "L": true, "XL": true, "2XL": false, "3XL": true,  "4XL": false },
            "Navy":       { "XS": false, "S": true, "M": true,  "L": true, "XL": true, "2XL": true,  "3XL": false, "4XL": true }
        },
        images: {
            "Black":      "images/basic-sweatpants-black.jpg",
            "Anthracite": "images/basic-sweatpants-anthracite.jpg",
            "Navy":       "images/basic-sweatpants-navy.jpg"
        },
        description: "Relaxed fit basic sweatpants with an elasticated waistband, side pockets, and soft inner fleece lining."
    },
    {
        id: 5,
        sku: "CHN-005",
        name: "Regular Fit Chino Pants",
        category: "Bottoms",
        fit: "Regular Fit",
        material: "98% Cotton, 2% Elastane",
        price: 1290,
        colors: ["Beige", "Brown", "Black"],
        sizes: ["28", "30", "32", "34", "36"],
        stock: {
            "Beige": { "28": true,  "30": true, "32": true, "34": true,  "36": false },
            "Brown": { "28": false, "30": true, "32": true, "34": false, "36": false },
            "Black": { "28": true,  "30": true, "32": true, "34": false, "36": true }
        },
        images: {
            "Beige": "images/regular-chino-beige.jpg",
            "Brown": "images/regular-chino-brown.jpg",
            "Black": "images/regular-chino-black.jpg"
        },
        description: "Classic straight-leg regular fit chinos crafted from durable stretch cotton twill."
    },
    {
        id: 6,
        sku: "DNM-006",
        name: "Baggy Fit Denim Jeans",
        category: "Bottoms",
        fit: "Baggy Fit",
        material: "100% Cotton Denim",
        price: 1450,
        colors: ["Classic Indigo", "Anthracite"],
        sizes: ["28", "30", "32", "34", "36"],
        stock: {
            "Classic Indigo": { "28": false, "30": true,  "32": true, "34": true, "36": false },
            "Anthracite":     { "28": true,  "30": false, "32": true, "34": true, "36": true }
        },
        images: {
            "Classic Indigo": "images/baggy-jeans-indigo.jpg",
            "Anthracite":     "images/baggy-jeans-anthracite.jpg"
        },
        description: "Loose-cut baggy denim jeans featuring a vintage wash and sturdy rigid cotton weave."
    },

    // dis-giyim (outer)
    {
        id: 7,
        sku: "JKT-007",
        name: "Hooded Water-Repellent Rain Jacket",
        category: "Outerwear",
        fit: "Regular Fit",
        material: "100% Polyamide (Water-Repellent)",
        price: 1850,
        colors: ["Black", "Grey", "White"],
        sizes: ["XS", "S", "M", "L", "XL", "2XL", "3XL", "4XL"],
        stock: {
            "Black": { "XS": true,  "S": true, "M": true, "L": true,  "XL": true, "2XL": true,  "3XL": false, "4XL": true },
            "Grey":  { "XS": false, "S": true, "M": true, "L": true,  "XL": true, "2XL": false, "3XL": false, "4XL": false },
            "White": { "XS": true,  "S": true, "M": true, "L": false, "XL": true, "2XL": true,  "3XL": false, "4XL": false }
        },
        images: {
            "Black": "images/sport-windbreaker-black.jpg",
            "Grey":  "images/sport-windbreaker-grey.jpg",
            "White": "images/sport-windbreaker-white.jpg"
        },
        description: ""
    },
    {
        id: 8,
        sku: "COT-008",
        name: "Wool-Blend Overcoat with Detachable Collar",
        category: "Outerwear",
        fit: "Regular Fit",
        material: "55% Wool, 40% Polyester, 5% Viscose",
        price: 3200,
        colors: ["Grey", "Brown", "Black"],
        sizes: ["XS", "S", "M", "L", "XL", "2XL", "3XL", "4XL"],
        stock: {
            "Grey":  { "XS": false, "S": true, "M": true, "L": true,  "XL": true, "2XL": true,  "3XL": false, "4XL": false },
            "Brown": { "XS": false, "S": true, "M": true, "L": false, "XL": true, "2XL": false, "3XL": true,  "4XL": false },
            "Black": { "XS": true,  "S": true, "M": true, "L": true,  "XL": true, "2XL": true,  "3XL": false, "4XL": false }
        },
        images: {
            "Grey":  "images/wool-overcoat-grey.jpg",
            "Brown": "images/wool-overcoat-brown.jpg",
            "Black": "images/wool-overcoat-black.jpg"
        },
        description: "Wool-blend fabric. Woven fabric. Neckline: V-neck. Long sleeves. Funnel collar. Zip closure. Two pockets. Button fastening."
    },
    {
        id: 9,
        sku: "BMB-009",
        name: "Padded Bomber Jacket",
        category: "Outerwear",
        fit: "Relaxed Fit",
        material: "100% Recycled Polyester",
        price: 2350,
        colors: ["Black", "Navy", "Khaki"],
        sizes: ["XS", "S", "M", "L", "XL", "2XL", "3XL", "4XL"],
        stock: {
            "Black": { "XS": true,  "S": true, "M": true, "L": true, "XL": true,  "2XL": true,  "3XL": true,  "4XL": false },
            "Navy":  { "XS": false, "S": true, "M": true, "L": true, "XL": true,  "2XL": true,  "3XL": false, "4XL": false },
            "Khaki": { "XS": true,  "S": true, "M": true, "L": true, "XL": false, "2XL": false, "3XL": true,  "4XL": false }
        },
        images: {
            "Black": "images/padded-bomber-black.jpg",
            "Navy":  "images/padded-bomber-navy.jpg",
            "Khaki": "images/padded-bomber-khaki.jpg"
        },
        description: "Bomber jacket with side pockets, front zip closure, and ribbed cuffs and hem."
    }
];
