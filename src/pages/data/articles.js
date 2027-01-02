import field0 from "../../assets/research/field/field_6.jpg";
import field1 from "../../assets/research/field/field_1.jpg";
import field2 from "../../assets/research/field/field_2.jpg";
import field3 from "../../assets/research/field/field_3.jpg";
import field4 from "../../assets/project/field_2.png";
import reservoirTitleMap from "../../assets/news/reservoir-sedimentation/title-reservoirs.jpg";
import paperFig1b from "../../assets/news/reservoir-sedimentation/paper-fig1b.jpg";
import paperFig2a from "../../assets/news/reservoir-sedimentation/paper-fig2a.jpg";
import paperFig3ab from "../../assets/news/reservoir-sedimentation/paper-fig3ab.jpg";
import paperFig4a from "../../assets/news/reservoir-sedimentation/paper-fig4a.jpg";
import paperExtFig8 from "../../assets/news/reservoir-sedimentation/paper-ext8.jpg";
import reservoirFill from "../../assets/news/reservoir-sedimentation/how-it-fills.png";
import reservoirKampingPuoy from "../../assets/news/reservoir-sedimentation/kamping-puoy.jpg";
import hydropowerTitle from "../../assets/news/reservoir-hydropower/title-map.jpg";
import hydropowerDrop from "../../assets/news/reservoir-hydropower/water-drop.png";
import hydropowerFig1a from "../../assets/news/reservoir-hydropower/paper-fig1a.jpg";
import hydropowerFig3a from "../../assets/news/reservoir-hydropower/paper-fig3a.jpg";
import hydropowerFig5c from "../../assets/news/reservoir-hydropower/paper-fig5c.jpg";
import floodPulseTitle from "../../assets/news/tonle-sap-flood-pulse/title-lake.jpg";
import floodPulseRiver from "../../assets/news/tonle-sap-flood-pulse/river-changes-direction.png";
import floodPulseFig1ab from "../../assets/news/tonle-sap-flood-pulse/paper-fig1ab.jpg";
import floodPulseFig5 from "../../assets/news/tonle-sap-flood-pulse/paper-fig5.jpg";

export const NEWS = [
  {
    id: 16,
    slug: "upstream-dams-tonle-sap-flood",
    featured: true,
    category: "Research Summary",
    image: floodPulseTitle,
    date: "January 2, 2027",
    readTime: "5 min read",
    title: "Upstream Dams Could Weaken the Yearly Flood That Fills Tonle Sap Lake",
    summary:
      "A 2018 study used computer models to test what could happen if dams hold back part of the Mekong's yearly flood. In the most extreme tests, the Tonle Sap River almost stopped flowing back into the lake.",
    author: "CWIL Research Team",

    takeaways: [
      "Every rainy season, the Mekong pushes water up the Tonle Sap River and into the lake. Dams that hold back the flood could weaken this.",
      "If the flood peak were cut in half, the flooded area around the lake in August to October could shrink by about 23%.",
      "If the peak were cut in half and also came one month late, the river could almost stop changing direction.",
      "Not every place would get drier. Some areas next to the lake and in the middle of the Mekong Delta could be under water for longer.",
    ],

    content: [
      { type: "heading", text: "What is the problem?" },
      {
        type: "paragraph",
        text: "The Mekong rises and falls once a year. Heavy rain makes it very high in the rainy season, and it is low in the dry season. Scientists call this yearly rise and fall the “flood pulse”. It brings water and rich mud to farms, fish and wetlands.",
      },
      {
        type: "paragraph",
        text: "The flood pulse also does something unusual in Cambodia. In the rainy season, the high Mekong pushes water up the Tonle Sap River and into Tonle Sap Lake. In the dry season, the river turns around and the lake drains back into the Mekong. This helps to support one of the world's largest freshwater fisheries.",
      },
      {
        type: "image",
        src: floodPulseRiver,
        wide: true,
        alt: "Two simple maps. In the rainy season, the Tonle Sap River flows from Phnom Penh to the lake and the lake grows. In the dry season, it flows from the lake to the Mekong and the lake shrinks.",
        caption:
          "The Tonle Sap River changes direction during the year. The drawing is simplified and not to scale.",
        credit: "Illustration: CWIL",
      },
      {
        type: "paragraph",
        text: "Dams can change this pattern. Hydropower dams often store water in the rainy season and release it in the dry season. The river's high flow becomes lower, and its low flow becomes higher. When the study was written, a few large dams were being built on the lower Mekong, about a dozen more were planned on the main river, and over a hundred on the rivers that join it.",
      },

      { type: "heading", text: "What did the researchers find?" },
      {
        type: "paragraph",
        text: "The team did not study one real dam. They used computer models of the river and changed the flow near Stung Treng, in northern Cambodia. They cut the highest flow of the year, called the flood peak, by 10%, 20%, 30%, 40% and 50%. The water held back was released at other times of the year. In some tests, the peak also came one month early or one month late.",
      },
      {
        type: "bars",
        title: "How much smaller the flooded area around Tonle Sap Lake could be, August to October",
        unit: "%",
        max: 30,
        items: [
          { label: "Peak cut by 10%", value: 4.6 },
          { label: "Peak cut by 20%", value: 8.6 },
          { label: "Peak cut by 30%", value: 12.5 },
          { label: "Peak cut by 40%", value: 17.8 },
          { label: "Peak cut by 50%", value: 23.1, highlight: true },
        ],
        caption:
          "Results for an average year. Chart by CWIL, using numbers from Pokhrel et al. (2018).",
      },
      {
        type: "paragraph",
        text: "In the dry season, the opposite happens. Because dams release more water then, the flooded area around the lake in April to June could grow by about 3% to 36%.",
      },
      {
        type: "paragraph",
        text: "The Tonle Sap River itself could change even more. The results cover a wide range, because the tests go from a small change to a very large one:",
      },
      {
        type: "stats",
        items: [
          { value: "14–87%", label: "less water could flow back into the lake, measured where the river meets the lake" },
          { value: "Up to 38 days", label: "later start of the flow into the lake" },
          { value: "Up to 51 days", label: "shorter time when the river flows into the lake" },
        ],
      },
      {
        type: "paragraph",
        text: "In an average year, the flow into the lake almost stopped when the peak was cut by half and came one month late. In a dry year like 1998, cutting the peak by half was enough to stop it, even without a delay.",
      },
      {
        type: "image",
        src: floodPulseFig5,
        wide: true,
        figure: "Figure 5",
        alt: "Six maps from the paper of Tonle Sap Lake and the Mekong Delta. The first shows normal flooding. The other five show the change when the flood peak is cut by 10 to 50 percent, with red around the lake and blue in the middle of the delta becoming stronger.",
        caption:
          "Map (a) shows how many months a year each place is normally under water. Maps (b) to (f) show the change, in months, when the flood peak is cut by 10% to 50%. Red places are flooded for less time, and blue places for more time. The star marks where the flow was changed. The coloured boxes mark areas that the paper discusses.",
      },

      { type: "heading", text: "Why does it matter?" },
      {
        type: "paragraph",
        text: "Many people and animals depend on the flood coming at the right time and staying for the right number of months. The researchers warn that changes to the flood pulse could harm nature and make it harder for the region to produce enough food.",
      },
      {
        type: "paragraph",
        text: "The effects would not be the same everywhere. Places that are normally flooded for about six months a year may change the least in an average year. Places flooded for only about one month could be flooded less often. In the Mekong Delta, the middle part could be flooded for longer, while many lower areas away from the main rivers could be flooded for less time.",
      },

      { type: "heading", text: "What about Cambodia?" },
      {
        type: "paragraph",
        text: "Cambodia is at the centre of this study. The area around Tonle Sap Lake and the land along the Mekong above Phnom Penh could both lose part of their yearly flood. In dry years, some of these places could be flooded for up to five months less, or even more than that.",
      },
      {
        type: "paragraph",
        text: "In our view, a smaller flood is not simply good news. It may lower the risk of damage in some places, but the same flood also feeds the lake, its fish and the farms around it. The study did not measure how many fish or how much rice could be lost.",
      },

      { type: "heading", text: "What can be done?" },
      {
        type: "paragraph",
        text: "The paper does not give a list of actions. It says that its results matter for planning hydropower that also protects food and nature. In our view, these steps would help:",
      },
      {
        type: "list",
        items: [
          { title: "Look at all the dams together.", text: "Many dams can add up to one large change in the river." },
          { title: "Protect the timing of the flood, not just its size.", text: "In the tests, a late peak made the effect on the Tonle Sap River stronger." },
          { title: "Plan for dry years.", text: "This is when the flow into the lake is most at risk." },
          { title: "Share dam and river data.", text: "The researchers had no information on how the planned dams would be run." },
        ],
      },
      {
        type: "callout",
        title: "How sure are these numbers?",
        text: "They show what could happen, not what will happen. The tests do not describe any real dam, and the biggest changes come from the most extreme tests. The model matched measured water levels well at the lake and Phnom Penh, but less well in the lower delta, and it did not include sea tides. The researchers also ask for caution because they did not have detailed maps of the lake bed. The study is from 2018 and uses climate data from 1981 to 2010, so it does not show what newer dams have done since.",
      },
      {
        type: "image",
        src: floodPulseFig1ab,
        wide: true,
        figure: "Figure 1a and 1b",
        alt: "Two maps from the paper side by side, showing how many months a year places are under water around Tonle Sap Lake and the Mekong Delta. The satellite map shows mostly short floods. The model map shows longer floods near the lake and in the delta.",
        caption:
          "A check of the model. Both maps show how many months a year each place is under water, from light brown (about 1 month) to dark blue (11 months or more). The satellite map is on the left and the model is on the right. They agree on where floods happen, but the model shows longer floods in many places. Satellites can also miss water under trees and plants.",
      },
    ],

    source: {
      authors: "Pokhrel, Y., Shin, S., Lin, Z., Yamazaki, D. & Qi, J.",
      researchBy: "Pokhrel et al.",
      year: 2018,
      title:
        "Potential Disruption of Flood Dynamics in the Lower Mekong River Basin Due to Upstream Flow Regulation",
      journal: "Scientific Reports",
      details: "8, 17767",
      url: "https://doi.org/10.1038/s41598-018-35823-4",
      figureCredit:
        "Figures marked “From the paper” are © The Author(s) 2018, used under the CC BY 4.0 licence (creativecommons.org/licenses/by/4.0). Figure 5 is shown in full. Figure 1a and 1b are cut from the full figure, with nothing else changed. The title background is part of Figure 1a, darkened behind the title.",
      note: "CWIL wrote this summary in simple words for general readers. CWIL did not carry out the study, and the authors have not reviewed this summary.",
    },
  },

  {
    id: 15,
    slug: "dams-without-turbines-hydropower",
    featured: true,
    category: "Research Summary",
    image: hydropowerTitle,
    date: "January 2, 2027",
    readTime: "5 min read",
    title: "Dams Without Turbines Could Add 15% to the World's Hydropower Storage",
    summary:
      "Scientists used a new satellite to measure how much energy the world's reservoirs can hold. They found that dams built for other uses, such as watering farms, could add about 15% more in theory, without building new reservoirs.",
    author: "CWIL Research Team",

    takeaways: [
      "The world's larger reservoirs could hold about 638 terawatt-hours of energy. This is less than half of an earlier estimate that was mostly based on the height of dams.",
      "About 22,500 reservoirs are not used to make electricity today. In theory, they could add about 15% to the energy held by reservoirs that are.",
      "The height that water falls matters as much as the amount of water. Mountain areas have the biggest drops.",
      "In places with strong wet and dry seasons, including Southeast Asia, this height changes a lot during the year.",
    ],

    content: [
      { type: "heading", text: "What is the problem?" },
      {
        type: "paragraph",
        text: "Hydropower makes electricity from falling water. A reservoir, the lake behind a dam, works a little like a battery. It holds water up high, and the energy is ready to use when the water is let down through a turbine, a machine that spins to make electricity.",
      },
      {
        type: "paragraph",
        text: "How much energy a reservoir holds depends on two things: how much water it has, and how far that water can fall. Scientists call this drop the “hydraulic head”. Many global studies used the height of the dam instead. But the water is usually lower than the top of the dam, and it goes up and down during the year.",
      },
      {
        type: "image",
        src: hydropowerDrop,
        wide: true,
        alt: "Two drawings of a dam holding the same amount of water. The one with the bigger drop to the river below holds more energy.",
        caption:
          "The same amount of water holds more energy when it can fall further.",
        credit: "Illustration: CWIL",
      },

      { type: "heading", text: "What did the researchers find?" },
      {
        type: "paragraph",
        text: "The team used SWOT, a satellite launched in 2022 by the space agencies of the United States and France. It measures the height of water from space. For 4,025 reservoirs, they compared the water level behind the dam with the river below it during 2024. They then used these results to estimate the drop for 22,363 more reservoirs. All of them are larger than 1 square kilometre.",
      },
      {
        type: "stats",
        items: [
          { value: "638 TWh", label: "of energy could be held by the world's larger reservoirs. One TWh (terawatt-hour) is one billion kilowatt-hours" },
          { value: "32 metres", label: "is the average drop from a reservoir down to the river below" },
          { value: "8 times", label: "more energy storage in 2020 than in 1960, as more dams were built" },
        ],
      },
      {
        type: "paragraph",
        text: "An earlier estimate by the International Energy Agency was about 1,500 TWh. The researchers say the main reason for the gap is that it was based on dam height. In their data, the real drop was only about 65% of the height of the dam on average.",
      },
      {
        type: "image",
        src: hydropowerFig1a,
        wide: true,
        figure: "Figure 1a",
        alt: "World map from the paper with circles for reservoirs, from white and green for small drops to dark blue for large drops. Dark blue circles are common in southwest China, Turkey, Japan and the Andes.",
        caption:
          "How far water can fall at each reservoir, in metres. Dark blue circles have the biggest drops, and are often in mountains. Pale circles have small drops, often on flat land. The small chart, marked (f), shows the same pattern: the drop is usually bigger where the land is steeper.",
      },
      {
        type: "paragraph",
        text: "The energy that reservoirs can hold grew from about 57 TWh in 1960 to 465 TWh in 2020. At first, countries such as the United States, Canada and Russia led the growth. After 2005, China and Brazil did.",
      },
      {
        type: "image",
        src: hydropowerFig5c,
        figure: "Figure 5c",
        alt: "Bar chart from the paper. Energy storage potential rises from about 57 terawatt-hours in 1960 to about 465 in 2020, with China growing quickly after 2005.",
        caption:
          "Growth in the energy that reservoirs can hold, by country. China is purple. The total is lower than 638 TWh because the chart does not include every reservoir.",
      },

      { type: "heading", text: "Why does it matter?" },
      {
        type: "paragraph",
        text: "Many dams were built to water farms, control floods or supply towns, and have no turbines. The study counts 22,509 reservoirs like this. Together they could hold about 85 TWh, which is 15% of what hydropower reservoirs can hold today.",
      },
      {
        type: "bars",
        title: "Possible extra energy storage from adding turbines to existing dams",
        unit: "%",
        max: 60,
        items: [
          { label: "India", value: 48, highlight: true },
          { label: "United States", value: 38, highlight: true },
          { label: "World", value: 15 },
        ],
        caption:
          "Compared with the energy that can be held by each place's hydropower reservoirs today. Chart by CWIL, using rounded numbers from Huang et al. (2026).",
      },
      {
        type: "paragraph",
        text: "New dams can break up rivers, harm nature and force people to move. Using dams that already exist may do less harm. But the 15% is a limit in theory. The real amount will be lower, because not every dam is suitable, and water is also needed for other uses.",
      },

      { type: "heading", text: "What about Cambodia?" },
      {
        type: "paragraph",
        text: "The paper does not give results for Cambodia. It does give one for the Mekong basin, the whole area that drains into the Mekong River. The average drop there is 54 metres, well above the world average of 32 metres.",
      },
      {
        type: "paragraph",
        text: "The paper also says that this drop changes strongly with the seasons in Southeast Asia. A bigger change can make a hydropower reservoir harder to run, although it does not directly show how much electricity is made.",
      },
      {
        type: "image",
        src: hydropowerFig3a,
        wide: true,
        figure: "Figure 3a",
        alt: "World map from the paper with circles showing how much the drop changes during the year. Orange and brown circles, for large changes, are common in India, China, Turkey and mainland Southeast Asia.",
        caption:
          "How much the drop changed during 2024, in metres. White and yellow circles changed little. Orange and brown circles changed by more than 10 metres.",
      },
      {
        type: "paragraph",
        text: "In our view, a high average for the Mekong does not mean that every dam there is a good place for turbines. Many of Cambodia's farm reservoirs are on flat land, where the drop is small. Each one would need its own study, and water for rice, fish and homes should be considered first.",
      },

      { type: "heading", text: "What can be done?" },
      {
        type: "list",
        items: [
          { title: "Look at existing dams first.", text: "Check which ones could safely make electricity before planning new ones." },
          { title: "Study each site.", text: "The researchers say that engineering, cost and the environment all need careful checks." },
          { title: "Measure the water, not just the dam.", text: "Real water levels give a better picture than the height of the dam." },
          { title: "Keep watching from space.", text: "More years of data, from several satellites, would show how dry and wet years change the results." },
        ],
      },
      {
        type: "callout",
        title: "How sure are these numbers?",
        text: "They are estimates, and some are very uncertain. The world total could be about 219 TWh higher or lower than 638. For dams without turbines, the estimate is 85 TWh, give or take 82, so the true amount could be close to zero or almost twice as big. The study covers only one year. It also assumes that half of the water in each reservoir can be used to make electricity.",
      },
    ],

    source: {
      authors: "Huang, L., Song, C., Liu, K. et al.",
      researchBy: "Huang et al.",
      year: 2026,
      title:
        "Global Estimate of Reservoir Hydropower Storage Potential Based on SWOT Observations",
      journal: "Earth's Future",
      details: "14, e2026EF008836",
      url: "https://doi.org/10.1029/2026EF008836",
      figureCredit:
        "Figures marked “From the paper” are © 2026 The Author(s), used under the CC BY 4.0 licence (creativecommons.org/licenses/by/4.0). Each is one part cut from the full figure, with nothing else changed. The title background is part of Figure 3a, darkened behind the title.",
      note: "CWIL wrote this summary in simple words for general readers. CWIL did not carry out the study, and the authors have not reviewed this summary.",
    },
  },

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
      figureCredit:
        "Figures marked “From the paper” are © The Author(s), under exclusive licence to Springer Nature Limited. The title background is part of Figure 1b, darkened behind the title.",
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
