import field0 from "../../assets/research/field/field_6.jpg";
import field1 from "../../assets/research/field/field_1.jpg";
import field2 from "../../assets/research/field/field_2.jpg";
import field3 from "../../assets/research/field/field_3.jpg";
import field4 from "../../assets/project/field_2.png";
import reservoirTitleMap from "../../assets/news/reservoir-sedimentation/title-map.jpg";
import paperFig1b from "../../assets/news/reservoir-sedimentation/paper-fig1b.jpg";
import paperFig2a from "../../assets/news/reservoir-sedimentation/paper-fig2a.jpg";
import paperFig3ab from "../../assets/news/reservoir-sedimentation/paper-fig3ab.jpg";
import paperFig4a from "../../assets/news/reservoir-sedimentation/paper-fig4a.jpg";
import paperExtFig8 from "../../assets/news/reservoir-sedimentation/paper-ext8.jpg";
import reservoirFill from "../../assets/news/reservoir-sedimentation/how-it-fills.png";
import reservoirKampingPuoy from "../../assets/news/reservoir-sedimentation/kamping-puoy.jpg";

export const NEWS = [
  {
    id: 14,
    slug: "small-reservoirs-filling-with-mud",
    featured: true,
    category: "Research Summary",
    image: reservoirTitleMap,
    date: "January 1, 2027",
    readTime: "4 min read",
    title: "The World's Reservoirs Are Filling With Mud, and Small Ones Fill Fastest",
    summary:
      "A new global study looked at more than 550,000 reservoirs. It warns that by 2060, more than half of them could be too full of mud and sand to do their job.",
    author: "CWIL Research Team",

    takeaways: [
      "Reservoirs lose about 7% of their storage space every 10 years, because rivers carry mud and sand into them.",
      "Small reservoirs fill up faster than large ones, but most earlier global studies looked mainly at the large ones.",
      "Dry regions are hit hardest. Few plants and loose soil mean that heavy rain washes more mud into the water.",
      "Planting trees and protecting soil upstream can slow the problem before costly digging is needed.",
    ],

    content: [
      { type: "heading", text: "What is the problem?" },
      {
        type: "paragraph",
        text: "A reservoir is a lake made by people, usually by building a dam across a river. It stores water for homes, farms and electricity, and it can hold back floods.",
      },
      {
        type: "paragraph",
        text: "But rivers do not carry only water. They also carry mud and sand, which scientists call sediment. When the river reaches the still water of a reservoir, the sediment sinks to the bottom and stays there. Year after year, it takes up space that was meant for water.",
      },
      {
        type: "image",
        src: reservoirFill,
        wide: true,
        alt: "Three side views of a reservoir behind a dam: new, filling up with mud, and with half of its space lost to mud.",
        caption:
          "How a reservoir fills up. The study counts a reservoir as no longer working properly once mud takes more than half of its space.",
        credit: "Illustration: CWIL",
      },
      {
        type: "paragraph",
        text: "The mud starts high up in the hills, where rain and wind wear away the soil. Rivers then carry it down to the reservoir. How much arrives depends on the weather, the shape of the land, the soil, the plants and how people use the land.",
      },
      {
        type: "image",
        src: paperFig2a,
        wide: true,
        figure: "Figure 2a",
        alt: "Drawing from the paper showing mud coming from mountains, travelling along a river and settling in a reservoir, with small drawings of six causes around it.",
        caption:
          "The journey of mud, from the mountains to the reservoir. The small drawings show what affects it: climate, the shape of the land (geomorphology), soil, water flow (hydrology), plants and land cover, and human activity.",
        credit: "Liu et al. (2026), Nature Sustainability. © The Author(s), under exclusive licence to Springer Nature Limited.",
      },

      { type: "heading", text: "What did the researchers find?" },
      {
        type: "paragraph",
        text: "The team collected measurements from 6,133 reservoirs in 56 countries. They used these to train a computer model, which then estimated how fast more than 550,000 reservoirs around the world are filling up. About 95% of them are small, with a surface of less than 1 square kilometre.",
      },
      {
        type: "stats",
        items: [
          { value: "7.3%", label: "of storage space lost every 10 years, on average" },
          { value: "Nearly 1 in 5", label: "reservoirs are at high risk, losing over 10% every 10 years" },
          { value: "2.1 billion", label: "people live in the areas where reservoirs fill fastest" },
        ],
      },
      {
        type: "paragraph",
        text: "Added together, the world loses about 36 cubic kilometres of storage each year. That is close to the full storage of China's Three Gorges Reservoir, one of the largest in the world.",
      },
      {
        type: "image",
        src: paperFig1b,
        wide: true,
        figure: "Figure 1b",
        alt: "World map from the paper with coloured dots for reservoirs, from blue for slow filling to dark red for fast filling.",
        caption:
          "How fast each reservoir is filling up. Every dot is a reservoir. Blue ones fill slowly. Dark red ones lose more than 10% of their space every 10 years.",
        credit: "Liu et al. (2026), Nature Sustainability. © The Author(s), under exclusive licence to Springer Nature Limited.",
      },

      { type: "heading", text: "Why do small reservoirs matter?" },
      {
        type: "paragraph",
        text: "A small reservoir has less space, so the same amount of mud fills it sooner. Many also have no regular checks or cleaning. Yet villages and farms often depend on them, especially in dry places.",
      },
      {
        type: "image",
        src: paperFig3ab,
        wide: true,
        figure: "Figure 3a and 3b",
        alt: "Two world maps from the paper. The map of small reservoirs shows much more red than the map of large reservoirs.",
        caption:
          "Large reservoirs (left) and small reservoirs (right). Redder colours mean faster filling, and the map of small reservoirs is clearly redder.",
        credit: "Liu et al. (2026), Nature Sustainability. © The Author(s), under exclusive licence to Springer Nature Limited.",
      },
      {
        type: "bars",
        title: "Reservoirs that may stop working properly by 2060",
        unit: "%",
        items: [
          { label: "Small reservoirs", value: 58.6, highlight: true },
          { label: "Large reservoirs", value: 38.1 },
          { label: "In dry regions", value: 73, highlight: true },
          { label: "In wet regions", value: 50 },
        ],
        caption:
          "Small means less than 1 square kilometre. Chart by CWIL, using numbers from Liu et al. (2026).",
      },

      { type: "heading", text: "Where is it happening fastest?" },
      {
        type: "paragraph",
        text: "The study found 16 areas where reservoirs are filling unusually fast. Many are dry places, but Indonesia and the Philippines are also on the list. Together, these areas hold about a quarter of the world's irrigated farmland, so the problem can also affect food.",
      },
      {
        type: "image",
        src: paperExtFig8,
        wide: true,
        figure: "Extended Data Figure 8",
        alt: "World map from the paper with 16 numbered areas where reservoirs fill fastest, including Western USA, the Indus Basin, the Philippines and Indonesia.",
        caption:
          "The 16 areas where reservoirs fill fastest, outlined in purple. Darker red means the researchers are more certain. AU means Australia.",
        credit: "Liu et al. (2026), Nature Sustainability. © The Author(s), under exclusive licence to Springer Nature Limited.",
      },

      { type: "heading", text: "What about Cambodia?" },
      {
        type: "paragraph",
        text: "Cambodia is not inside any of the 16 areas. On the paper's world map, the Mekong basin is in a lower-risk group, where about 10 to 25% of reservoirs may stop working properly by 2060. That is good news, but it is not zero.",
      },
      {
        type: "image",
        src: paperFig4a,
        wide: true,
        figure: "Figure 4a",
        alt: "World map from the paper showing the share of reservoirs in each river basin that may stop working properly by 2060. The Mekong basin is light blue.",
        caption:
          "The share of reservoirs in each river basin that may stop working properly by 2060. Red means most of them, blue means few. The Mekong basin is light blue. The key with the years 2040 to 2100 belongs to other charts in the paper.",
        credit: "Liu et al. (2026), Nature Sustainability. © The Author(s), under exclusive licence to Springer Nature Limited.",
      },
      {
        type: "paragraph",
        text: "Farmers in Cambodia also rely on reservoirs to water their rice. In our view, the lesson is simple: check how much mud is building up now, while it is still easier to manage.",
      },
      {
        type: "image",
        src: reservoirKampingPuoy,
        wide: true,
        alt: "Satellite image of Kamping Puoy reservoir between two hills, with green rice fields to the north.",
        caption:
          "Kamping Puoy reservoir in Battambang, with green fields beside it. It is shown as a local example and was not discussed in the paper.",
        credit:
          "Satellite image: contains modified Copernicus Sentinel-2 data, 1 February 2026, processed by CWIL",
      },

      { type: "heading", text: "What can be done?" },
      {
        type: "list",
        items: [
          { title: "Protect the land upstream.", text: "Trees and healthy soil keep mud from reaching the river." },
          { title: "Check reservoirs regularly.", text: "Measuring the mud early gives people time to act." },
          { title: "Let the mud pass through.", text: "Some dams can use gates or side tunnels to move muddy water past the dam." },
          { title: "Dig it out when needed.", text: "This works, but it is expensive. Removing the mud worldwide could cost up to US$100 billion a year." },
        ],
      },
      {
        type: "callout",
        title: "How sure are these numbers?",
        text: "They are estimates, not exact predictions. The study's range for 2060 is 48 to 64% of all reservoirs, with 58% as the main estimate. It assumes that mud keeps building up at the same speed, and it has little information on how each reservoir is managed.",
      },
    ],

    source: {
      researchBy: "Liu et al.",
      authors: "Liu, K., Fan, C., Song, C. et al.",
      year: 2026,
      title:
        "Global patterns of reservoir sedimentation and overlooked risks in small reservoirs",
      journal: "Nature Sustainability",
      details: "9, 1325–1337",
      url: "https://doi.org/10.1038/s41893-026-01859-y",
      note: "CWIL wrote this summary in simple words for general readers. CWIL did not carry out the study, and the authors have not reviewed this summary.",
    },
  },


  {
    id: 13,
    slug: "river-morphology-japan",
    featured: true,
    category: "Research",
    image: field0,
    date: "July 19, 2026",
    readTime: "6 min read",
    title: "Tracking 38 Years of River Morphology Changes in Japan River",
    summary:
      "CWIL completed a multi-decadal assessment of river migration, erosion, and deposition dynamics using Landsat imagery from 1988–2026.",
    author: "CWIL River Engineering Team",

    content: [
      {
        type: "paragraph",
        text: "The Kankai River in eastern Nepal has undergone substantial morphological changes over the last four decades.",
      },

      {
        type: "image",
        src: field0,
        caption:
          "Figure 1. Erosion and deposition zones identified from Landsat imagery.",
      },

      {
        type: "paragraph",
        text: "Using annual Landsat imagery from 1988 to 2026, CWIL developed river masks through NDWI analysis.",
      },

      {
        type: "image",
        src: field0,
        caption:
          "Figure 2. Historical channel migration between 1988 and 2026.",
      },
    ],
  },

  {
    id: 1,
    slug: "kankai-river-morphology-nepal",
    featured: true,
    category: "Research",
    image: field0,
    date: "July 15, 2026",
    readTime: "6 min read",
    title:
      "Tracking 38 Years of River Morphology Changes in Nepal's Kankai River",
    summary:
      "CWIL completed a multi-decadal assessment of river migration, erosion, and deposition dynamics using Landsat imagery from 1988–2026.",
    author: "CWIL River Engineering Team",
    content: `
The Kankai River in eastern Nepal has undergone substantial morphological changes over the last four decades. Understanding these changes is essential for river management, flood mitigation, and sustainable infrastructure planning.

Using annual Landsat imagery from 1988 to 2026, CWIL developed river masks through NDWI analysis and extracted historical channel boundaries. This enabled the quantification of river migration, erosion, deposition, and changes in active channel area.

Results reveal periods of rapid bank erosion as well as channel stabilization phases. Spatial patterns indicate that sediment movement is strongly linked to upstream land cover dynamics and hydrological variability.

The study demonstrates how remote sensing provides an efficient approach for long-term river monitoring where field measurements are limited.
`,
  },

  {
    id: 2,
    slug: "sarawak-hydropower-screening",
    category: "Hydropower",
    image: field1,
    date: "July 10, 2026",
    readTime: "5 min read",
    title: "AI-Assisted Screening of Hydropower Opportunities in Sarawak",
    summary:
      "Combining geospatial analysis, terrain modeling, and machine learning to identify promising hydropower locations.",
    author: "CWIL Hydropower Group",
    content: `
CWIL carried out a regional-scale screening study for identifying potential hydropower sites across Sarawak, Malaysia.

Digital elevation models, river networks, rainfall patterns, land cover, and environmental constraints were integrated into a GIS-based framework. Machine learning techniques were explored to accelerate preliminary site selection.

The workflow automatically evaluates river segments based on head availability, catchment size, expected flow conditions, accessibility, and environmental sensitivity.

The resulting database provides decision makers with a transparent and scalable method for prioritizing future hydropower investments.
`,
  },

  {
    id: 3,
    slug: "dynamic-world-landcover",
    category: "Technology",
    image: field2,
    date: "June 25, 2026",
    readTime: "4 min read",
    title: "Using Dynamic World for Near Real-Time Land Cover Mapping",
    summary:
      "Exploring AI-generated land cover products for water resource planning and environmental monitoring.",
    author: "CWIL GIS Team",
    content: `
Land cover information is fundamental for hydrological modeling, environmental assessment, and watershed management.

This study evaluates Google's Dynamic World dataset as a near real-time source of land cover information. The system applies deep learning techniques to Sentinel-2 imagery to generate continuously updated classifications.

CWIL assessed the dataset across various watershed environments and compared results against conventional classification methods.

Findings suggest that Dynamic World significantly reduces processing time while maintaining useful accuracy for regional water planning applications.
`,
  },

  {
    id: 4,
    slug: "mekong-flood-warning-system",
    category: "Flood Management",
    image: field3,
    date: "June 18, 2026",
    readTime: "5 min read",
    title:
      "Developing a Flood Early Warning Framework for the Lower Mekong Basin",
    summary:
      "Integrating hydrological forecasting, Earth observation, and real-time communication systems for disaster preparedness.",
    author: "CWIL Flood Team",
    content: `
Flooding remains one of the most significant natural hazards throughout the Lower Mekong Basin.

CWIL developed a conceptual early warning framework integrating rainfall forecasting, hydrological simulation, satellite-based flood mapping, and digital communication systems.

The framework supports timely decision-making by providing flood forecasts, risk maps, and automated warning messages to communities and authorities.

The approach demonstrates how modern geospatial technologies can enhance disaster preparedness and resilience.
`,
  },

  {
    id: 5,
    slug: "tonle-sap-water-security",
    category: "Water Supply",
    image: field4,
    date: "June 05, 2026",
    readTime: "4 min read",
    title: "Assessing Future Water Security for Tonle Sap Communities",
    summary:
      "Evaluating surface and groundwater resources to support sustainable water supply planning under climate change.",
    author: "CWIL Water Resources Team",
    content: `
Tonle Sap supports millions of people through fisheries, agriculture, and domestic water use.

This study investigated future water availability under population growth and climate change scenarios. Surface water, groundwater, and seasonal storage conditions were evaluated.

Results indicate increasing pressure on water resources during dry seasons, highlighting the need for adaptive water management strategies.

The findings provide valuable insights for long-term community water security planning.
`,
  },

  {
    id: 6,
    slug: "remote-sensing-flood-mapping",
    category: "Remote Sensing",
    image: field3,
    date: "May 27, 2026",
    readTime: "3 min read",
    title: "Satellite-Based Flood Mapping Using Sentinel-1 SAR Imagery",
    summary:
      "CWIL tested rapid flood detection workflows for emergency response using cloud-based geospatial processing platforms.",
    author: "CWIL Earth Observation Team",
    content: `
Rapid flood mapping is essential during emergencies.

Using Sentinel-1 SAR imagery, CWIL developed an automated workflow capable of detecting flood extent even under cloudy conditions.

The methodology combines SAR image processing, thresholding techniques, and cloud-based analysis to generate flood maps within hours of image acquisition.

The system has strong potential for emergency response and post-disaster assessment.
`,
  },

  {
    id: 7,
    slug: "land-cover-change-hydropower-basin",
    category: "Environmental Assessment",
    image: field1,
    date: "May 15, 2026",
    readTime: "6 min read",
    title:
      "Twenty Years of Land Cover Change in a Hydropower Development Basin",
    summary:
      "Long-term landscape transformation was evaluated to support sustainable hydropower planning and reservoir management.",
    author: "CWIL Environmental Team",
    content: `
Land cover change influences erosion rates, sediment delivery, and watershed hydrology.

CWIL analyzed two decades of satellite imagery to evaluate forest loss, agricultural expansion, and urban development within a proposed hydropower basin.

The results highlight areas where environmental management interventions could reduce future sedimentation risks.

The study supports more sustainable hydropower planning and operation.
`,
  },

  {
    id: 8,
    slug: "machine-learning-soil-erosion",
    category: "Artificial Intelligence",
    image: field0,
    date: "May 04, 2026",
    readTime: "5 min read",
    title: "Machine Learning Approaches for Soil Erosion Risk Assessment",
    summary:
      "Testing ensemble machine learning models to identify erosion hotspots and prioritize watershed conservation measures.",
    author: "CWIL AI Lab",
    content: `
Accurate identification of erosion hotspots is critical for watershed management.

CWIL compared multiple machine learning algorithms using terrain, rainfall, land cover, and soil data.

Results demonstrate strong predictive performance for identifying high-risk erosion zones.

These methods provide an efficient alternative to conventional erosion assessment approaches.
`,
  },

  {
    id: 9,
    slug: "cwil-launches-website",
    category: "Announcement",
    image: field2,
    date: "April 28, 2026",
    readTime: "2 min read",
    title: "CWIL Launches Its Official Website",
    summary:
      "The new platform showcases projects, research findings, publications, and innovative water intelligence solutions.",
    author: "CWIL Communications",
    content: `
CWIL officially launched its new website to showcase research projects, publications, technical services, and organizational activities.

The platform was designed with a focus on accessibility, scientific communication, and public engagement.

Future updates will include interactive maps, project databases, publications, and educational resources.
`,
  },

  {
    id: 10,
    slug: "river-sediment-source-analysis",
    category: "River Engineering",
    image: field0,
    date: "April 15, 2026",
    readTime: "7 min read",
    title:
      "Identifying Sediment Source Zones Through River Morphology Analysis",
    summary:
      "Combining river migration patterns, terrain analysis, and watershed characteristics to understand sediment pathways.",
    author: "CWIL River Engineering Team",
    content: `
Understanding sediment sources is essential for river management and infrastructure planning.

CWIL combined river morphology analysis, terrain assessment, and watershed characteristics to identify major sediment-producing zones.

The findings improve understanding of sediment transport pathways and support targeted watershed conservation efforts.
`,
  },

  {
    id: 11,
    slug: "sediment-testing",
    category: "River Engineering",
    image: field2,
    date: "April 15, 2026",
    readTime: "7 min read",
    title: "Sediment Source Zones Through River Morphology Analysis",
    summary:
      "Combining river migration patterns, terrain analysis, and watershed characteristics to understand sediment pathways.",
    author: "CWIL River Engineering Team",
    content: `
CWIL officially launched its new website to showcase research projects, publications, technical services, and organizational activities.

The platform was designed with a focus on accessibility, scientific communication, and public engagement.

Future updates will include interactive maps, project databases, publications, and educational resources.
`,
  },

  {
    id: 12,
    slug: "river-morphology-cambodia",
    featured: true,
    category: "Research",
    image: field1,
    date: "July 19, 2026",
    readTime: "6 min read",
    title: "Tracking 38 Years of River Morphology Changes in Cambodia River",
    summary:
      "CWIL completed a multi-decadal assessment of river migration, erosion, and deposition dynamics using Landsat imagery from 1988–2026.",
    author: "CWIL River Engineering Team",

    content: [
      {
        type: "paragraph",
        text: "The Kankai River in eastern Nepal has undergone substantial morphological changes over the last four decades.",
      },

      {
        type: "image",
        src: field0,
        caption:
          "Figure 1. Erosion and deposition zones identified from Landsat imagery.",
      },

      {
        type: "paragraph",
        text: "Using annual Landsat imagery from 1988 to 2026, CWIL developed river masks through NDWI analysis.",
      },

      {
        type: "image",
        src: field0,
        caption:
          "Figure 2. Historical channel migration between 1988 and 2026.",
      },
    ],
  },
];
