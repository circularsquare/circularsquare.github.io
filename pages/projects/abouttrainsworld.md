---
layout: page
title: trains world
permalink: /projects/trainsworld/
---

is a free browser game where you can build trains around the world!

<!-- ![line 6 in new york, its stops and boardings](/assets/trainsworld/line-6.png){: .side .thin} -->
trains world offers
- diverse demand   
    - work, leisure, attractions, and other destination types
    - intercity demand fit on real world data
- realistic pathfinding
    - passengers consider many routes for crowding, price, and time
- optimization: smoothly handle **thousands** of stations and a global network

you can [try it here](/trainsworld/). 

<!-- ![lines and stations around herald square in manhattan](/assets/trainsworld/midtown-map.png){: .narrow} -->
below is some more information about trainsworld, for those who are curious.

[construction](#construction) · [scheduling](#scheduling) · [demand](#demand) · [pathfinding](#pathfinding) · [money](#money) · [common issues](#common-issues) · [sources](#sources)

### construction

building is easy in trainsworld!
![drawing track, with its cost](/assets/trainsworld/track-tool.png){: .side}

track has one of 7 levels, ranging from -3 to +3. 

- track at grade (0) is cheap but cannot go over water, costs money at road crossings, and is expensive over steep terrain.
- viaducts (+1) can go over water and are somewhat cheap, but are expensive in steep terrain.
- tunnels (-2) are very expensive to maintain, but can travel under long distances of water and do not get more expensive in steep terrain.

track intersecting at the same level will cause delays. a ramp to change level is 200 meters long. when placing track, the game will try to *auto-ramp* to avoid same-level intersections. it will also auto-ramp over water, if needed. 

to avoid same-level intersections at merges, the game will also try to automatically insert a flyover if there is enough room.

#### track count
you can place single-track. there are two types of single-track.

two-way single-track can be used for low capacity infrequent lines. trains will pass each other at stations, which are default two-track stations and thus allow passing. 

one-way single track is mostly useful for interchanges and flyovers. 

currently, quad-track is simply two parallel double-tracks. station placement on quad track needs to be done as if it were two double-tracks. quad tracks are planned to be reworked to allow AA/BB running, and single stations that span all four tracks.

#### track type

there is normal track and high speed track. there are also normal trains and high speed trains. any trains can run on any track, but you'll only get high speeds if you have high speed trains on high speed track. i might add maglev later.

there are also trams, which only run on their own type of track. to build a tram, you must build track and select "tram". they snap to streets by default, because if they run over streets they are cheaper. you can stop snapping to streets by holding "ctrl".

buses and ferries do not run on track. bus stops are default automatically placed spaced apart (and at transfer points), and can be manually placed if desired. ferries simply run between their ports/stations.

#### snapping
two helpful construction features are *snap to real world network* and *snap beside track*. 

by snapping to real world network, you can place very long real world rail corridors very fast. you can cross france with one click. you can build the trans-siberian railroad with like ten clicks. 

with snap beside track, it's easy to create express routes. instead of a specific quad track feature, you can simply snap one pair of tracks next to another, automatically avoiding intersections, and then branch it off wherever needed. this lets you quickly double up a long route without needing to trace the entire route.

### scheduling
to add stops for a line, you can click a desired start point, end point, and then quick-fill all passed stations.

to make a loop line, you can generally *right-click* a station that you want to loop back to.

trains can be added to a line for one of three demand segments (times of day, low/med/high demand). or you can set certain target headways, for instance, saying that a line should have trains spaced apart every 4 minutes.

to create different running patterns, you can *copy line* and it'll put the new copied line into a *line group* with the reference line. you can see the entire line group's routing at once, and easily branch off lines at the ends, or short turn some lines to keep trains' average load even. pictured is my lexington avenue line group.

you can run express and local trains on the same double track, though it will cause heavy slowdowns, especially for frequent lines. you can add passing tracks at stations to partially alleviate this delay, letting trains pass each other without constructing a full line as quad track.

![adding stops to a line](/assets/trainsworld/editing-stops.png){: .half}
![a line group's diagram, lexington avenue](/assets/trainsworld/line-diagram.png){: .half}

### demand
the trip demand model is the core of trainsworld. it is our estimate of what trips people want to take. the model is static, so the number of people that want to travel between two given places does not respond to constructed networks.
![new york's city panel, its train share and trips](/assets/trainsworld/city-panel.png){: .side .small}
![trips at one spot by purpose and time of day](/assets/trainsworld/trip-purposes.png){: .side .below}

#### work
work commutes are the most common type of trip. we take the locations of jobs and homes, usually from national census data, and assign homes to jobs with a gravity model.

work trips are concentrated into the morning and evening rush hour.

#### leisure, errands
homes spawn leisure trips. some of these trips are assigned to nearby food and recreation jobs, weighted by how many jobs are in each spot. 

some leisure trips are social trips where people visit other peoples' homes. some go to parks. 

leisure trips are on average shorter than work trips, and happen more on weekends and evenings.

errand trips are assigned in a similar way to leisure, using different job sectors. errands are on average the shortest trips, representing people going to nearby stores and offices.

#### school, medical, airports, attractions
these trips come from specific published numbers, or are estimates from open data.

for schools, official enrollments where available, otherwise scale OSM schools by area they take up. similar for medical desitnations. 

for airports, official passenger counts. 

for attractions, we use wikidata visitor accouts where available, but also scale attraction demand for all attracitons in a city to try to get closer to what we'd expect from published city-wide visitor counts.

primary/secondary school trips are very short. university trips are somewhat short. airport trips are very long. 

some airport and attraction trips start from hotels rather than from homes.

#### weekends and holidays

people travel differently on different days. 

weekday mornings and afternoons are dominated by work trips, while weekends and holidays are dominated by leisure and errands. 

one-day holidays mostly behave like weekends, with less travel overall, with social leisure travel relatively more important. for large multi-day holidays, like the Chinese Golden Week, intercity travel spikes at the beginning and end, but falls a lot in cities in the middle of the holiday.

#### intercity demand
city borders are drawn to minimize inter-city trips, which are aggregated at a coarser level.

in general, trips between cities in the same country are at the same level as if they were in one city, at 100% scale.

trips that cross international borders are generally set to 5-25% of what they would otherwise be, depending on average income in the area. this tends to fit real travel patterns.

trips between connected countries with no customs (such as the Schengen Area) are usually set to 50%.

trips between countries at war are set to 0%. 

some countries have light damping at the province/state level as well, to better match real world travel patterns. 

all these numbers are subject to change.

### pathfinding

people can take the <span class="mode-train">train</span>, <span class="mode-walk">walk</span>, or <span class="mode-car">"drive"</span> (car/moped/bike).

![trip bubbles around a station in new york](/assets/trainsworld/demand-bubbles.png){: .side}

a person will consider the effective time for each for these modes, and pick one of the best ones. passengers switch their choice with a soft threshold, so if a <span class="mode-train">train</span> takes 50% longer than a <span class="mode-car">car</span> on a certain route, it might still get 20% of the passengers on that route, as opposed to 0%. this models personal preference, among other things. the threshold is less soft when choosing between two different <span class="mode-train">train</span> routes, where people will mostly just take the fastest, least crowded, cheapest route.

each person has a money per time value. a person's value of time varies, and depends in part on the average income in the country.
![a trip in washington, by train, car and walking](/assets/trainsworld/trip-explorer.png){: .side}

the <span class="mode-car">"drive"</span> cost counts the time to drive, the time to park at the destination (which is often very high for urban centers), and the cost of car ownership.

the <span class="mode-train">train</span> cost counts the walks to and from the stations, the total fare including any transfers, train crowding, and any waiting they have to do for the train (up to a cap, after which we assume the person will check the timetable and arrive shortly before the train)

crowded trains at >70% of capacity will feel like a slowdown, which causes passengers to distribute along parallel routes even if one is slightly faster. 

people can also <span class="mode-car">"drive"</span> to <span class="mode-train">train</span> stations, then park and ride. but they are still charged for car ownership and parking, and there is a fixed penalty for parking and riding, so this mode is usually not common.

#### intercity travel
in addition to <span class="mode-train">train</span>, <span class="mode-walk">walk</span>, and <span class="mode-car">drive</span>, people can also take the plane. plane mostly starts being used over driving at around ~500km. its cost depends on travel time to an airport, time spent waiting at the airport, and the fare.

### money 
this game is easier than real life. when trainsworld costs are compared to a cheap metro / rail country, like Spain,

- construction costs about equal 
- track and station maintenance is about equal (Spain is known for probably not spending enough on maintenance)
- train running costs about 0.7x as much

also, money runs at 100x speed. in one in game day, you make what you would make in 100 days.

### community
you can browse other peoples worlds in community!     

if you upload a save, you can send a link for other people to load it and explore. currently, saves are not automatically re-uploaded as you add to your maps.


### common issues
- train turning is too full
    - build a terminal improvement at the end station, or split the route and have trains terminate at different stations
- track is too full
    - there is no quick solution, you must build more parallel track (consider selecting the track and doubling it up)
- merge is too full
    - rebuild it as a crossover
- want to delete lots of stuff at once
    - use the select tool, hotkey (4)
- want to manually set stop order
    - drag stops around in the stops list
- want a loop line
    - by clicking all the stops going around in order, then right clicking the first stop again, it should make a loop line
- long distance line has few riders 
    - build more feeder lines (local lines that can transfer with the long distance line)
- line losing a lot of money
    - try running fewer or shorter trains
- want to run time faster or slower
    - double click the 16x speed button

consider joining the [discord](https://discord.com/invite/RemhwVcZFw) if you have questions or suggestions!


### acknowledgement

trains world is inspired by games like [nimby rails](https://store.steampowered.com/app/1134710/NIMBY_Rails/), [subway builder](https://www.subwaybuilder.com/), and [metrodreamin'](https://metrodreamin.com/edit/MGdSOE9DT1Rhd2I4ZTJrTmZRWlBSMEhnYXVzMnw0). 

this game is made by claudes and anita.

### sources

Map data © OpenStreetMap contributors, under the Open Database License.

Basemap © OpenMapTiles, served by OpenFreeMap. Rail lines from OpenStreetMap and national rail registers.

Map style adapted from [Positron](https://raw.githubusercontent.com/openmaptiles/positron-gl-style/master/LICENSE.md) by CARTO, Stamen and Paul Norman (CC BY), via OpenMapTiles and OpenFreeMap.

© EuroGeographics for the administrative boundaries.

Population and built-up areas from GHSL, © European Union 1995-2025, and Kontur Population (CC BY 4.0).

Boundaries from geoBoundaries (Spain's from the Instituto Geográfico Nacional, CC BY 4.0), Natural Earth and the Office for National Statistics. Contains OS data © Crown copyright and database right 2025.

Boundaries in Azerbaijan, Bhutan, Cambodia, Colombia, Egypt, Iran, Laos, Nepal, Pakistan, Peru, Qatar and Türkiye from OCHA, via the Humanitarian Data Exchange ([CC BY 3.0 IGO](https://creativecommons.org/licenses/by/3.0/igo/)). Population tables from the same place for Bhutan (National Statistics Bureau), Colombia (DANE), Iran (Statistical Centre of Iran), Laos (Lao Statistics Bureau) and Türkiye (TurkStat). Boundaries in Lebanon and Palestine and population estimates for Lebanon, also from OCHA.

Contains public sector information licensed under the Open Government Licence v3.0 (ONS, Nomis, Department for Education, National Records of Scotland, NISRA) and the Open Government Licence (Ontario).

Contains information licensed under the Open Government Licence – Toronto. Toronto timetables from the Toronto Transit Commission, GO Transit and UP Express (Metrolinx).

Powered by TfL Open Data. Contains Network Rail Infrastructure Limited data, used under the Open Government Licence v3.0. Great Britain National Rail timetables via aubin.app.

Adapted from Statistics Canada, 2021 Census. This does not constitute an endorsement by Statistics Canada of this product.

Australian Bureau of Statistics, 2021 Census and statistical areas (CC BY 4.0).

Stats NZ, 2023 Census, statistical areas and 2025 employee counts (CC BY 4.0).

US Census Bureau, NCES, FAA and the Bureau of Transportation Statistics.

Population of Indonesia and the Philippines from US Census Bureau tables, via the Humanitarian Data Exchange (CC BY).

New York subway, LIRR and Metro-North timetables from MTA open data, NJ Transit rail timetables, and PATH timetables from the Port Authority of New York and New Jersey. The game is not affiliated with or endorsed by the MTA, NJ Transit or the Port Authority.

Paris timetables © Île-de-France Mobilités. Contient des informations d'[Île-de-France Mobilités](https://transport.data.gouv.fr/datasets/horaires-prevus-sur-les-lignes-de-transport-en-commun-dile-de-france-gtfs-datahub), présentement mises à disposition aux conditions de la [Licence Mobilités](https://cloud.fabmob.io/s/eYWWJBdM3fQiFNm).

China township populations from the ASPECT population grid (Ju et al. 2025, Scientific Data).

INSEE and geo.api.gouv.fr (Licence Ouverte 2.0). © Statistisches Bundesamt (Destatis), Zensus 2022. © BKG 2025, dl-de/by-2-0. Pendleratlas of the statistical offices of the Federation and the Länder.

Processed from Japan's 2020 census and 2021 economic census (Statistics Bureau of Japan, e-Stat) and National Land Numerical Information (MLIT).

IBGE. Metrô de São Paulo origin and destination survey 2017. Ministry of the Interior and Safety (Korea). Census of India 2011. Shanghai Municipal Statistics Bureau.

Fuente: INEGI, Censo de Población y Vivienda 2020, Marco Geoestadístico 2020 and DENUE 2026.

Fuente: Departamento Administrativo Nacional de Estadística: [www.dane.gov.co](https://www.dane.gov.co).

The Central Bureau of Statistics (CBS), Selected Data by Localities and Statistical Areas, 2022 Census (7 September 2026), available online: [data.gov.il](https://data.gov.il/dataset/3bd97fde-6cc3-456d-ab63-1caad16b2b6a), according to the CBS license at the website [www.cbs.gov.il](https://www.cbs.gov.il/en/Pages/Enduser-license.aspx).

Palestinian Central Bureau of Statistics, 2025 population estimates (CC BY 4.0).

Hong Kong jobs from the 2021-based Territorial Population and Employment Data Matrix, by the Planning Department of the Government of the Hong Kong SAR, via DATA.GOV.HK.

Contains information from [Employed Residents Aged 15 Years and Over by Planning Area of Workplace, Usual Mode of Transport to Work and Planning Region of Residence (Census of Population 2020)](https://data.gov.sg/datasets/d_5b38192e9c6f8d2c5f38c70939c76e71/view) accessed on 24 December 2026, from the Singapore Department of Statistics, under the [Singapore Open Data Licence](https://data.gov.sg/open-data-licence).

Taiwan figures from the Directorate-General of Budget, Accounting and Statistics, the Ministry of the Interior and the Ministry of Education, 2023 and 2024.

Russia's 2021 census from Rosstat, processed by Esli byt tochnym, 2025, [doi 10.48612/tochno/allsettlements](https://doi.org/10.48612/tochno/allsettlements) (CC BY 4.0).

District populations from [Thomas Brinkhoff: City Population, http://www.citypopulation.de](http://www.citypopulation.de) (CC BY 3.0). First published by the National Institute of Statistics (Cambodia), CAPMAS (Egypt), the Central Statistical Organization (Iraq), Statistics Korea, the National Statistical Committee (Kyrgyzstan), the High Commission for Planning (Morocco), INEI (Peru), the Planning and Statistics Authority (Qatar), the National Statistical Office (Thailand), the Statistics Agency of Uzbekistan ([www.stat.uz](https://www.stat.uz)) and the General Statistics Office (Vietnam).

World Bank (CC BY 4.0), ILO modelled estimates (CC BY 4.0), Maddison Project Database 2023 (CC BY 4.0), Eurostat, Wikidata and OurAirports.

Trips between countries from the Global Transnational Mobility Dataset 2.0 by Grohmann, Recchi and Bernasconi (European University Institute, 2026), [doi 10.5281/zenodo.18496028](https://doi.org/10.5281/zenodo.18496028) (CC BY 4.0), Eurostat (tour_dem_ttw, 2019), Statistics Canada (table 24-10-0053-01, 2019), INEGI (Encuestas de Viajeros Internacionales, 2019) and national tourism counts for 35 pairs of countries.

Large lakes from Natural Earth. Terrain classes from GEDTM30 (OpenGeoHub, CC BY 4.0). Hill shading from Terrain Tiles on AWS Open Data.

Satellite imagery: EOxCloudless [https://cloudless.eox.at](https://cloudless.eox.at) by EOX IT Services GmbH (Contains modified Copernicus Sentinel data 2024), under [CC BY-NC-SA 4.0](https://cloudless.eox.at/license-non-commercial), GSI Japan (Geospatial Information Authority of Japan) and the USGS National Map.

Fonts Zen Maru Gothic, Huninn, Hanzi Round (cut from Chill Round M by ChillType), Noto Sans, Nunito and Parastoo, under the SIL Open Font License 1.1.

Flags beside player names: flag-icons by Panayiotis Lipiridis and circle-flags by HatScripts (MIT licence); Japanese prefecture flags and flags of Spanish regions, the Azores and Paris from Wikimedia Commons (public domain or CC0).

[Finger snap (recording)](https://freesound.org/people/banan_/sounds/387082/) by banan_ on Freesound (CC0). Cork pop by Universfield, wood knock by rohhsadotcom and magazine insert by freesounds-4u, all from Pixabay.

All data was adapted for this game.

The game's data files are under the Open Database License (ODbL), as the OpenStreetMap data they come from is.
