import { APPLIANCE_REPAIR_COST_ANSWER } from '@/lib/business';
import { MUNICIPALITY_COORDINATES } from '@/lib/town-coordinates';

export interface CityFaq {
  q: string;
  a: string;
}

export interface CityReason {
  title: string;
  body: string;
}

export interface City {
  slug: string;
  name: string;
  county: string;
  region: string;
  intro: string;
  faqs: CityFaq[];
  whyUs: CityReason[];
  neighborhoods: string[];
}

export const cities: City[] = [
  {
    slug: 'new-haven',
    name: 'New Haven',
    county: 'New Haven County',
    region: 'Greater New Haven',
    intro:
      "New Haven's a tough town for appliances. Half the housing stock in East Rock and Wooster Square is triple-deckers built before World War II, which means original wiring, tight stairwells, and dryers vented straight out a window that was never meant for one. We run calls from Fair Haven to Westville every week, and street parking near Yale is its own adventure for the van.",
    faqs: [
      {
        q: "Can you get a repair truck down these narrow streets near Yale?",
        a: "Yeah, our vans are built for tight city driving and we deal with metered parking near campus all the time. Worst case our tech circles the block once. It's never held up a repair yet.",
      },
      {
        q: "My fridge is in a third-floor walkup in Fair Haven, is that a problem?",
        a: "Not really. Most of what breaks on a fridge, the compressor, the ice maker, the seals, gets fixed right where it sits. We only need to move the unit itself for something rare, and we bring the right dolly for stairs.",
      },
      {
        q: "Do you work on older gas ranges in the Victorian homes around Wooster Square?",
        a: "All the time. Old gas ranges in that part of town usually just need a new igniter or a cleaned out burner orifice. The stove itself often outlasts three owners if you keep up with small fixes like that.",
      },
      {
        q: "How fast can someone get to my apartment near downtown?",
        a: "Same day in most cases if you call before noon. Downtown and East Rock are close to where our techs already run jobs most mornings, so it's usually one of our shorter drives of the day.",
      },
    ],
    whyUs: [
      {
        title: 'Same-Day Service',
        body: "Our techs are already running East Rock, Wooster Square, and Fair Haven most mornings, so a New Haven call usually just slots into a route that's already headed your way.",
      },
      {
        title: 'Fully Insured',
        body: "Every tech we send into a pre-war triple-decker is fully insured, background-checked, and comfortable working around original knob-and-tube wiring without cutting corners.",
      },
      {
        title: '90-Day Warranty',
        body: "Landlords and renters both get the same 90-day parts and labor warranty, which matters in a city where a lot of appliances change hands between tenants.",
      },
      {
        title: 'OEM Parts on Board',
        body: "City apartments tend to run mid-size, common models, so we stock the parts that fail most in that class and finish most New Haven jobs in one visit.",
      },
    ],
    neighborhoods: ['East Rock', 'Wooster Square', 'Fair Haven', 'Westville', 'Downtown / Yale'],
  },
  {
    slug: 'hamden',
    name: 'Hamden',
    county: 'New Haven County',
    region: 'Greater New Haven',
    intro:
      "Hamden's a mixed bag. You've got tight ranch homes off Whitney Avenue, bigger colonials up near Sleeping Giant, and a pile of rental units around Quinnipiac that turn over every August. We've fixed washers in all of them, and the state park traffic on weekends is the only thing that ever slows us down getting to Mount Carmel.",
    faqs: [
      {
        q: "Do you fix appliances in the student rentals near Quinnipiac?",
        a: "We do a lot of these. Landlords usually want the cheapest fix that holds until the lease turns over, and we're upfront about which repairs make sense for a rental versus a house you're staying in for years.",
      },
      {
        q: "I'm in Spring Glen and my dryer smells like it's burning. Is that urgent?",
        a: "Yes, call us right away. A burning smell from a dryer is almost always lint built up near the heating element and it's a real fire risk. We can usually get someone out same day for anything that smells like that.",
      },
      {
        q: "Does Sleeping Giant traffic ever delay you getting to Mount Carmel?",
        a: "On a nice weekend, maybe by twenty minutes if the park is packed. We build a little extra time into those appointments so it doesn't throw off your whole afternoon.",
      },
      {
        q: "What's the most common appliance issue you see in Hamden?",
        a: "Washing machines that won't spin, honestly. A lot of the older homes have washers on uneven basement floors, and once the machine's out of level it throws the bearing off fast.",
      },
    ],
    whyUs: [
      {
        title: 'Same-Day Service',
        body: "Hamden is home base for us, so it isn't a detour on the route, it's the start of it. Call before noon and there's almost always a same-day slot for Spring Glen, Whitneyville, or Mount Carmel.",
      },
      {
        title: 'Fully Insured',
        body: "Our whole crew is fully insured, and the techs who cover Hamden day to day know the difference between a ranch off Whitney Ave and a Mount Carmel colonial before they even ring the bell.",
      },
      {
        title: '90-Day Warranty',
        body: "Every repair carries a 90-day parts and labor warranty, homeowner or landlord. In the Quinnipiac rental turnover season that guarantee has saved more than a few property managers a second service call.",
      },
      {
        title: 'OEM Parts on Board',
        body: "Because we're out here so often, our vans carry OEM parts for the exact washer and dryer models that fail most on Hamden's uneven basement floors, so most visits finish in one stop.",
      },
    ],
    neighborhoods: ['Whitneyville', 'Spring Glen', 'Mount Carmel', 'Highwood', 'Centerville'],
  },
  {
    slug: 'west-haven',
    name: 'West Haven',
    county: 'New Haven County',
    region: 'Greater New Haven',
    intro:
      "Living a few blocks from the Sound in West Haven is great until you notice what salt air does to outdoor dryer vents and exposed metal parts. We see it constantly around Savin Rock and Allingtown, corrosion that an inland town barely has to think about. It's 06516 pretty much the whole way through, and beach traffic in summer is the only thing that slows us down.",
    faqs: [
      {
        q: "Does living near the beach actually damage appliances?",
        a: "It does, more than people expect. Salt air eats through dryer vent covers and outdoor unit housings faster than you'd think. If your dryer vent is within a mile of the water, I'd check it every season instead of once a year.",
      },
      {
        q: "Can you still get to Savin Rock during the summer beach traffic?",
        a: "Yes, we just plan around it. Our techs know to avoid Beach Street around peak afternoon hours in July and August, so it barely adds any time to the appointment.",
      },
      {
        q: "My washer is in a small beach cottage basement, is that a problem for repairs?",
        a: "Not usually. A lot of those cottages have tighter basements than a standard house, but our techs carry compact tools built for exactly that kind of space.",
      },
      {
        q: "Do you work on older units in the Allingtown apartment buildings?",
        a: "We do, regularly. Property managers over there call us because we're fast and we don't nickel and dime them on the estimate.",
      },
    ],
    whyUs: [
      {
        title: 'Same-Day Service',
        body: "We route around Beach Street traffic instead of through it, so Savin Rock and Allingtown calls still land same day even during the busiest summer weekends.",
      },
      {
        title: 'Fully Insured',
        body: "Salt-air corrosion means a tech sometimes has to work around a rusted-out bracket or panel, and every one of ours is insured and trained not to force a repair that isn't safe.",
      },
      {
        title: '90-Day Warranty',
        body: "Coastal appliances age faster, so we back every West Haven repair with a 90-day parts and labor warranty instead of a shorter window some shops offer.",
      },
      {
        title: 'OEM Parts on Board',
        body: "We keep replacement vent caps, seals, and housings on the van specifically for shoreline corrosion issues, since it's such a common call this close to the water.",
      },
    ],
    neighborhoods: ['Savin Rock', 'Allingtown', 'Sea Bluff', 'West Shore', 'Oak Street'],
  },
  {
    slug: 'east-haven',
    name: 'East Haven',
    county: 'New Haven County',
    region: 'Greater New Haven',
    intro:
      "East Haven's small enough that our techs know most of the streets in Momauguin and Foxon without the GPS. It's a lot of older ranch homes and beach cottages near Short Beach, plus the noise from Tweed airport that everybody stops hearing after a while. One zip code, 06512, covers the whole town.",
    faqs: [
      {
        q: "Do you service the older cottages out by Short Beach?",
        a: "Yes, we're out there often. A lot of those homes were built as summer places and later converted to year round, so the appliance hookups aren't always up to modern code. We work around what's there.",
      },
      {
        q: "Does the noise from Tweed airport ever get in the way of a repair?",
        a: "Not for the work itself. Our techs just talk a little louder near Foxon when a plane's coming in. It's more funny than anything.",
      },
      {
        q: "My oven in Momauguin won't hold temperature, what usually causes that?",
        a: "Nine times out of ten it's a failing temperature sensor or a bad igniter on gas models. Both are quick fixes and parts are cheap, usually under fifty bucks.",
      },
      {
        q: "Are you familiar with the older electrical panels in East Haven's ranch homes?",
        a: "Very. A lot of those homes still have their original panels from the sixties, so we always check the breaker before assuming the appliance itself is the problem.",
      },
    ],
    whyUs: [
      {
        title: 'Same-Day Service',
        body: "East Haven is small enough that our techs cover Momauguin, Foxon, and Short Beach back to back, so same-day slots are easy to hold even on short notice.",
      },
      {
        title: 'Fully Insured',
        body: "Every technician is fully insured, and knows to check a sixties-era breaker panel before writing off the appliance as the problem.",
      },
      {
        title: '90-Day Warranty',
        body: "Whether it's a converted Short Beach cottage or a ranch off Main Street, every repair gets the same 90-day parts and labor warranty.",
      },
      {
        title: 'OEM Parts on Board',
        body: "We stock the sensors and igniters that fail most on East Haven's older ovens and ranges, so most calls close out without a second trip.",
      },
    ],
    neighborhoods: ['Momauguin', 'Foxon', 'Short Beach', 'Fort Hale', 'Main Street'],
  },
  {
    slug: 'north-haven',
    name: 'North Haven',
    county: 'New Haven County',
    region: 'Greater New Haven',
    intro:
      "North Haven's got two different personalities depending which side of the Quinnipiac you're on. The Broadway and Route 5 side is all newer construction and shopping plazas, while the older side near the river still has farmhouses with appliances that have been running since the Reagan administration. We cover 06473 top to bottom.",
    faqs: [
      {
        q: "Do you fix appliances in the newer subdivisions off Route 5?",
        a: "All the time, and honestly those calls tend to be quick. Newer homes usually have modern appliances, so it's more often a simple part swap than a real diagnosis.",
      },
      {
        q: "What about the older farmhouses near the Quinnipiac River?",
        a: "Those are a different story, and I mean that in a good way. A lot of those old appliances were built to last and just need a belt or a new switch to keep going another decade.",
      },
      {
        q: "Is there a difference in cost for older versus newer homes?",
        a: "Not really for labor. Parts can run a little more for older models since we sometimes special order them, but we'll tell you that cost upfront before starting anything.",
      },
      {
        q: "How quickly can you get to the Route 5 business corridor?",
        a: "Same day almost always. It's a central spot for us and easy to reach from wherever our other North Haven jobs are that morning.",
      },
    ],
    whyUs: [
      {
        title: 'Same-Day Service',
        body: "North Haven sits central to our other routes, so whether you're off Route 5 or out toward Clintonville, same-day slots are the norm, not the exception.",
      },
      {
        title: 'Fully Insured',
        body: "Our insured techs handle both ends of town, from builder-grade units in the newer plazas-adjacent subdivisions to decades-old appliances on the Quinnipiac riverside.",
      },
      {
        title: '90-Day Warranty',
        body: "Older or newer, every North Haven repair is backed by the same 90-day parts and labor warranty, no exceptions for vintage.",
      },
      {
        title: 'OEM Parts on Board',
        body: "We carry common parts for newer builder-grade models and can special order for older farmhouse units, telling you the cost difference upfront either way.",
      },
    ],
    neighborhoods: ['Clintonville', 'Broadway / Route 5 Corridor', 'Skiff Street', 'Quinnipiac Riverside'],
  },
  {
    slug: 'woodbridge',
    name: 'Woodbridge',
    county: 'New Haven County',
    region: 'Greater New Haven',
    intro:
      "Woodbridge is quiet and wooded, big lots, longer driveways, and a lot of homes on well water instead of city lines. That well water changes how appliances age here, especially dishwashers and washing machines, way more than people in New Haven ten minutes away ever have to think about.",
    faqs: [
      {
        q: "Does well water really affect my dishwasher that much?",
        a: "Yes, hard well water builds up mineral scale on heating elements and spray arms faster than city water does. If your dishwasher in Woodbridge isn't cleaning like it used to, that's usually the first thing we check.",
      },
      {
        q: "My driveway is pretty long, will that be an issue for a service call?",
        a: "Not at all. A lot of Woodbridge homes have long driveways and our techs are used to it. Just let us know if there's anything unusual like a gate code when you book.",
      },
      {
        q: "Do you recommend a water softener to protect appliances out here?",
        a: "For a lot of these older wells, yeah. It's not our product to sell, but if we see scale buildup that's clearly shortening your appliance's life, we'll say so honestly.",
      },
      {
        q: "How far out do you typically book in a low-density town like this?",
        a: "Usually same week, often same day if you call in the morning. Woodbridge isn't as dense as some towns, but it's not out of our normal route.",
      },
    ],
    whyUs: [
      {
        title: 'Same-Day Service',
        body: "Woodbridge isn't as dense as New Haven, but it's a short run from Amity and our other western towns, so most calls off Center or Racebrook still land same day.",
      },
      {
        title: 'Fully Insured',
        body: "Every tech is fully insured and knows to check for well-water scale buildup on a dishwasher or washer before assuming a part has simply failed.",
      },
      {
        title: '90-Day Warranty',
        body: "Well water shortens appliance life, so the 90-day parts and labor warranty matters more here than in towns on city water, and we back it the same way.",
      },
      {
        title: 'OEM Parts on Board',
        body: "We carry the heating elements and spray arms that fail first from hard well water, which covers most Woodbridge dishwasher calls in a single visit.",
      },
    ],
    neighborhoods: ['Woodbridge Center', 'Racebrook Road Corridor', 'Amity', 'Country Club Road Area'],
  },
  {
    slug: 'orange',
    name: 'Orange',
    county: 'New Haven County',
    region: 'Greater New Haven',
    intro:
      "Orange runs along the Boston Post Road with plazas and offices on one side and quiet family neighborhoods on the other, up past the fairgrounds toward High Plains. It's one of the more even mixes we service, newer builds next to homes that have been in the same family for decades.",
    faqs: [
      {
        q: "Do you service both the commercial strip and residential areas?",
        a: "Mostly residential, homes and rentals, though we've helped a few property managers near the Post Road plazas with break room appliances too.",
      },
      {
        q: "What's the most common repair you see in the newer High Plains developments?",
        a: "Dishwasher racks and spray arms, mostly. A lot of the builder-grade dishwashers in newer construction are fine machines but the plastic components wear faster than you'd expect.",
      },
      {
        q: "Is there a wait time difference during Fair Grounds events?",
        a: "A little, if there's a big event pulling traffic onto the Post Road. We just build extra travel time into those appointments so it doesn't affect your window.",
      },
      {
        q: "Do older Orange homes near town center have different wiring issues?",
        a: "Sometimes. A handful of the older colonials still have original wiring that wasn't built for today's appliance loads, so we always check the breaker box first if something keeps tripping.",
      },
    ],
    whyUs: [
      {
        title: 'Same-Day Service',
        body: "We build Fair Grounds event traffic into the schedule ahead of time, so a High Plains or Grassy Hill appointment rarely gets bumped by a busy Post Road afternoon.",
      },
      {
        title: 'Fully Insured',
        body: "Insured techs handle both the newer High Plains builds and the older colonials near town center, checking original wiring first when something keeps tripping a breaker.",
      },
      {
        title: '90-Day Warranty',
        body: "Every Orange repair, residential or the occasional Post Road commercial call, carries the same 90-day parts and labor warranty.",
      },
      {
        title: 'OEM Parts on Board',
        body: "We keep builder-grade dishwasher racks and spray arms on the van since that's the most common failure point in Orange's newer developments.",
      },
    ],
    neighborhoods: ['High Plains', 'Grassy Hill', 'Turkey Hill', 'Racebrook', 'Orange Center'],
  },
  {
    slug: 'bethany',
    name: 'Bethany',
    county: 'New Haven County',
    region: 'Greater New Haven',
    intro:
      "Bethany's the most rural town we cover, mostly farms and wooded lots with no real downtown to speak of. Almost every house out here is on well water and septic, and that combination shows up in appliance wear in ways a shoreline town never sees.",
    faqs: [
      {
        q: "Do you actually come all the way out to Bethany?",
        a: "We do, regularly. It's a smaller call volume than New Haven but we've got customers out here we've worked with for years, so it's a normal stop on our route.",
      },
      {
        q: "Does well water cause the same mineral buildup here as other towns?",
        a: "Usually more, honestly. Bethany wells tend to run harder than what we see closer to the shoreline, so washing machines and dishwashers scale up faster if nobody's treating the water.",
      },
      {
        q: "My house is pretty far off the main road, is that an issue?",
        a: "Not for us. Just give us clear directions or a pin drop when you book, since GPS can be spotty out in the more wooded parts of town.",
      },
      {
        q: "Is there a longer wait to get service out here compared to New Haven?",
        a: "Sometimes a day longer if our schedule that week is packed with closer jobs, but we don't push Bethany calls to the back of the line. Most weeks it's still same day.",
      },
    ],
    whyUs: [
      {
        title: 'Same-Day Service',
        body: "Bethany gets fewer calls than a town like New Haven, but we don't treat it as an afterthought, most weeks it's still a same-day appointment if you call in the morning.",
      },
      {
        title: 'Fully Insured',
        body: "Insured techs who are used to hard well water and septic setups, which changes what actually fails on a washer or dishwasher out here.",
      },
      {
        title: '90-Day Warranty',
        body: "Hard Bethany well water is rough on appliances, so the 90-day parts and labor warranty carries real weight for the calls we run out here.",
      },
      {
        title: 'OEM Parts on Board',
        body: "We stock the scale-prone parts that fail fastest on hard well water so a Bethany dishwasher or washer repair doesn't need a second, far-out trip.",
      },
    ],
    neighborhoods: ['Bethany Center', 'Downs Road', 'Amity Area', 'Pole Bridge Road'],
  },
  {
    slug: 'branford',
    name: 'Branford',
    county: 'New Haven County',
    region: 'Greater New Haven',
    intro:
      "Branford's shoreline character is obvious the second you cross into Stony Creek or Short Beach, older cottages packed close together, salt air, and a lot of appliances that have seen more humidity than a normal inland kitchen ever will. Indian Neck's a similar story, older homes with appliance closets that were never built with modern units in mind.",
    faqs: [
      {
        q: "Do the Thimble Island ferries or summer crowds slow your response time?",
        a: "A bit in July and August around Stony Creek dock, but we know to route around it. It rarely adds more than fifteen or twenty minutes.",
      },
      {
        q: "Does salt air near Short Beach shorten appliance life?",
        a: "It does, especially on outdoor dryer vents and any appliance near a door that stays open a lot in summer. We see corrosion issues here more than most of our other towns.",
      },
      {
        q: "My appliance closet in Indian Neck is really tight, will that be a problem?",
        a: "Usually fine. A lot of those older shoreline homes have snug appliance closets and our techs are used to working in tight spots without pulling the whole unit out.",
      },
      {
        q: "Do you handle seasonal cottages that are only occupied part of the year?",
        a: "Yes, and that's actually a common call, an appliance that sat unused all winter and needs a once-over before the family comes back for summer.",
      },
    ],
    whyUs: [
      {
        title: 'Same-Day Service',
        body: "We route around the Stony Creek dock crowds in summer, so Short Beach and Indian Neck calls hold their same-day slot even on a packed Thimble Islands weekend.",
      },
      {
        title: 'Fully Insured',
        body: "Insured techs who've worked enough Branford shoreline homes to know how to fix a unit in a snug older appliance closet without tearing the surround apart.",
      },
      {
        title: '90-Day Warranty',
        body: "Salt-air wear means a repair sometimes needs a follow-up look, which is exactly what the 90-day parts and labor warranty is there for.",
      },
      {
        title: 'OEM Parts on Board',
        body: "We carry vent covers and housings suited to salt-air corrosion, since that's the most common failure we see this close to Long Island Sound.",
      },
    ],
    neighborhoods: ['Stony Creek', 'Short Beach', 'Indian Neck', 'Pine Orchard', 'Branford Center'],
  },
  {
    slug: 'milford',
    name: 'Milford',
    county: 'New Haven County',
    region: 'Greater New Haven',
    intro:
      "Milford's got more coastline than almost any town we cover, from Woodmont down to Walnut Beach and Devon, so we see the same story a lot: an appliance that's ten years old but looks twenty because of the salt air. Add in the beach cottages that got converted to year-round homes and the hookups aren't always standard.",
    faqs: [
      {
        q: "Do beach cottages converted to year-round homes cause repair issues?",
        a: "Sometimes, yeah. A lot of those Walnut Beach and Woodmont cottages have appliance hookups that were added later and aren't quite up to modern spec. We just work with what's actually there.",
      },
      {
        q: "Does the salt air in Milford affect washers and dryers the way it does elsewhere on the shoreline?",
        a: "Pretty similarly. Anything near the water corrodes faster, especially exposed metal on the back of a washer or a dryer's outdoor vent cap.",
      },
      {
        q: "How's parking and access for a service call near Devon?",
        a: "Usually easy, most of that area has driveways rather than street parking, so it's one of our simpler stops to get in and out of.",
      },
      {
        q: "What's the most common summer season call you get in Milford?",
        a: "Refrigerators and ice makers, by a wide margin. More people home for the summer means the fridge just works harder, and it shows.",
      },
    ],
    whyUs: [
      {
        title: 'Same-Day Service',
        body: "Milford's coastline runs long, but Woodmont, Walnut Beach, and Devon are all normal stops for us, so same-day is standard even during peak summer season.",
      },
      {
        title: 'Fully Insured',
        body: "Insured techs who know to check a converted cottage's appliance hookups against modern spec before assuming the unit itself is what failed.",
      },
      {
        title: '90-Day Warranty',
        body: "Salt-air wear plus the added strain of a busy summer fridge means the 90-day parts and labor warranty gets used, and honored, more here than most towns.",
      },
      {
        title: 'OEM Parts on Board',
        body: "We keep ice maker and refrigerator parts stocked heading into summer since that's Milford's most common seasonal call by a wide margin.",
      },
    ],
    neighborhoods: ['Woodmont', 'Walnut Beach', 'Devon', 'Point Beach', 'Downtown Milford'],
  },
  {
    slug: 'shelton',
    name: 'Shelton',
    county: 'Fairfield County',
    region: 'Greater New Haven',
    intro:
      "Shelton's grown a lot in the last twenty years, newer condos and office parks along Constitution Boulevard next to older neighborhoods like Huntington and White Hills that have been there since before there was a bridge over the Housatonic in that spot. We fix appliances on both sides of that divide pretty much every week.",
    faqs: [
      {
        q: "Do you service the newer condo developments near Constitution Boulevard?",
        a: "Yes, often. Condo appliances tend to be builder-grade units, so parts are usually easy to source and repairs go quick.",
      },
      {
        q: "What about the older homes in Huntington and White Hills?",
        a: "Those calls take a little more diagnosing since the appliances vary more, but we've got techs who've worked that part of town for years and know what tends to fail first.",
      },
      {
        q: "Is access difficult for the hilly streets near White Hills?",
        a: "Not really, our vans handle hills fine. The only time it slows us down is a heavy snow day, same as anywhere else.",
      },
      {
        q: "Do you work with property managers on the newer Shelton developments?",
        a: "We do, and it's one of the more common relationships we have in town. Fast turnaround matters a lot when a unit's occupied and the tenant's without a fridge.",
      },
    ],
    whyUs: [
      {
        title: 'Same-Day Service',
        body: "Same-day holds up whether it's a Constitution Boulevard condo or a Huntington farmhouse, our vans handle Shelton's hills fine outside of a heavy snow day.",
      },
      {
        title: 'Fully Insured',
        body: "Insured techs who work both sides of town, from quick builder-grade condo swaps to the more involved diagnosing that older White Hills homes sometimes need.",
      },
      {
        title: '90-Day Warranty',
        body: "New condo or old farmhouse, every Shelton repair gets the same 90-day parts and labor warranty, no fine print based on the building's age.",
      },
      {
        title: 'OEM Parts on Board',
        body: "We keep common builder-grade parts on hand for the condo corridor and can source the less common parts older Huntington and White Hills units sometimes need.",
      },
    ],
    neighborhoods: ['Huntington', 'White Hills', 'Long Hill', 'Constitution Boulevard Corridor', 'Downtown Shelton'],
  },
  {
    slug: 'derby',
    name: 'Derby',
    county: 'New Haven County',
    region: 'Greater New Haven',
    intro:
      "Derby's the smallest city in Connecticut, and it feels like it, tight streets, older homes packed close where the Naugatuck meets the Housatonic. Parking's tighter than almost anywhere else we cover, but our techs know the shortcuts by now.",
    faqs: [
      {
        q: "Is parking really that tight for a service van in Derby?",
        a: "It can be, especially on the older streets downtown. Our techs know to grab a spot early rather than circle, and it hasn't caused a missed appointment yet.",
      },
      {
        q: "Do the older homes here have appliance hookups that cause problems?",
        a: "Sometimes. A fair number of Derby's houses are older two-families with hookups that were added or modified over the years, so we always double check the actual setup before quoting a repair.",
      },
      {
        q: "What's the most common issue you see on Derby's older refrigerators?",
        a: "Compressor and condenser fan problems, mostly. A lot of these units are older models that were built solid, so it's often cheaper to fix than replace.",
      },
      {
        q: "How fast can you get across town given how small Derby is?",
        a: "Pretty fast. It's one of our quicker towns to fully cover since nothing's more than a few minutes from anything else.",
      },
    ],
    whyUs: [
      {
        title: 'Same-Day Service',
        body: "Derby is small enough that our techs can cross the whole city in minutes, which makes it one of our easiest towns to hold a tight same-day window in.",
      },
      {
        title: 'Fully Insured',
        body: "Insured techs who double check a two-family home's actual hookup setup before quoting anything, since those get modified more here than in newer towns.",
      },
      {
        title: '90-Day Warranty',
        body: "Every Derby repair, downtown two-family or otherwise, carries the standard 90-day parts and labor warranty.",
      },
      {
        title: 'OEM Parts on Board',
        body: "We stock compressor and condenser fan parts since those are the most common failure on Derby's older, well-built refrigerators.",
      },
    ],
    neighborhoods: ['Downtown Derby', 'Home Place', 'Hawthorne Avenue Area', 'Derby Landing'],
  },
  {
    slug: 'ansonia',
    name: 'Ansonia',
    county: 'New Haven County',
    region: 'Greater New Haven',
    intro:
      "Ansonia's an old mill town up the Naugatuck Valley, hillside streets and older multi-family homes that go back to when the factories were still running full shifts. A lot of the electrical panels haven't been touched since then either, so appliance calls here often start with a look at the breaker box.",
    faqs: [
      {
        q: "Are the older electrical panels in Ansonia a common issue?",
        a: "Yes, more here than in most towns we cover. If an appliance keeps tripping a breaker, sometimes it's the panel itself that's overdue for an upgrade, which we'll tell you honestly even though that's not our repair to do.",
      },
      {
        q: "Do you fix appliances in the older multi-family homes near downtown?",
        a: "All the time. A lot of those buildings have shared basements with washers and dryers that get heavy use, so we see a lot of worn belts and bearings.",
      },
      {
        q: "Are the hillside streets a problem for getting a van in?",
        a: "Not usually, though a heavy ice storm can slow things down same as anywhere in the valley. Our techs know which streets get tricky first.",
      },
      {
        q: "What does a typical repair cost look like for an older Ansonia home?",
        a: APPLIANCE_REPAIR_COST_ANSWER,
      },
    ],
    whyUs: [
      {
        title: 'Same-Day Service',
        body: "Same-day holds for Ansonia's hillside streets except in a real ice storm, our techs know which roads get tricky first and plan around them.",
      },
      {
        title: 'Fully Insured',
        body: "Insured techs who check an old mill-town electrical panel first when something keeps tripping, and tell you honestly if the panel, not the appliance, is overdue.",
      },
      {
        title: '90-Day Warranty',
        body: "Downtown multi-family or hillside single home, every Ansonia repair carries the same 90-day parts and labor warranty.",
      },
      {
        title: 'OEM Parts on Board',
        body: "Shared basement laundry in Ansonia's older multi-families wears out belts and bearings fast, so those are exactly the parts we keep stocked for this town.",
      },
    ],
    neighborhoods: ['Downtown Ansonia', 'Hilltop', 'Woodbridge Avenue Area', 'Riverside'],
  },
  {
    slug: 'naugatuck',
    name: 'Naugatuck',
    county: 'New Haven County',
    region: 'Greater New Haven',
    intro:
      "Naugatuck's still got that old borough feel, steep hills, older homes built for the rubber factory workers, and a downtown that hasn't changed shape much in decades. We've fixed appliances in basements you practically need to duck to get into all over this town.",
    faqs: [
      {
        q: "Do the steep driveways and hills in Naugatuck cause access problems?",
        a: "Not really for us, though winter ice on some of those hillside driveways can slow a visit down. We just ask you clear a path if there's been recent snow.",
      },
      {
        q: "Are the basements in Naugatuck's older homes hard to work in?",
        a: "Some are pretty low ceilinged, yeah, especially in the older borough homes. Our techs are used to it and bring the right tools for tighter spaces.",
      },
      {
        q: "What's the most common washer issue you see in this area?",
        a: "Worn out suspension springs and bad bearings, mostly from age. A lot of these machines have been running in the same basement for fifteen, twenty years.",
      },
      {
        q: "Do you offer evening appointments for people who work in Waterbury?",
        a: "Yes, we know a lot of Naugatuck folks commute out of town for work, so evening slots are one of our more popular options here.",
      },
    ],
    whyUs: [
      {
        title: 'Same-Day Service',
        body: "We offer evening slots as well as same-day daytime appointments, since a lot of Naugatuck residents commute out to Waterbury and need a window that works around that.",
      },
      {
        title: 'Fully Insured',
        body: "Insured techs who bring the right tools for the low-ceilinged basements common in Naugatuck's older borough homes.",
      },
      {
        title: '90-Day Warranty',
        body: "Every Naugatuck repair, hillside or downtown, carries the standard 90-day parts and labor warranty.",
      },
      {
        title: 'OEM Parts on Board',
        body: "We stock washer suspension springs and bearings since that's the most common failure on machines that have run in the same Naugatuck basement for fifteen or twenty years.",
      },
    ],
    neighborhoods: ['Union City', 'Salem', 'City Hill', 'Downtown Borough'],
  },
  {
    slug: 'cheshire',
    name: 'Cheshire',
    county: 'New Haven County',
    region: 'Greater New Haven',
    intro:
      "Cheshire's a pretty even family suburb, newer developments mixed with older colonials, and it's usually one of our more straightforward towns to service. Most of the calls here are standard stuff, nothing too unusual about the housing that changes how we approach a repair.",
    faqs: [
      {
        q: "Is Cheshire generally an easy town for you to service?",
        a: "Yes, honestly. Most homes here have modern hookups and easy access, so appointments tend to move quick and predictable.",
      },
      {
        q: "What's the most common appliance call in the newer Cheshire developments?",
        a: "Dishwashers not draining properly. It's usually a clogged filter or a kinked drain hose, both quick fixes.",
      },
      {
        q: "Do you see many older appliances still running in Cheshire?",
        a: "Some, especially in the older colonials near town center. Those tend to be sturdier builds and often just need a part instead of a full replacement.",
      },
      {
        q: "How quickly can I get an appointment in Cheshire?",
        a: "Usually same day if you call in the morning. It's a central spot for us between our other New Haven County stops.",
      },
    ],
    whyUs: [
      {
        title: 'Same-Day Service',
        body: "Cheshire sits central between our other New Haven County stops, so it's one of the more predictable same-day towns on our route.",
      },
      {
        title: 'Fully Insured',
        body: "Insured techs who move quick through Cheshire's modern hookups and know the sturdier older colonials near town center often just need a part, not a replacement.",
      },
      {
        title: '90-Day Warranty',
        body: "Standard 90-day parts and labor warranty on every Cheshire repair, new development or town center colonial alike.",
      },
      {
        title: 'OEM Parts on Board',
        body: "We keep dishwasher filters and drain hoses stocked since a clogged one is Cheshire's most common newer-development call by a wide margin.",
      },
    ],
    neighborhoods: ['Cheshire Center', 'West Main', 'Mixville', 'Highland'],
  },
  {
    slug: 'meriden',
    name: 'Meriden',
    county: 'New Haven County',
    region: 'Greater New Haven',
    intro:
      "Meriden earned the nickname Silver City back when the factories here were turning out silverware, and you can still see that history in the older triple-deckers around Hanover and the East Side. Newer subdivisions fill out the rest of town, so we're fixing appliances in everything from hundred-year-old multi-families to five-year-old builds in the same week.",
    faqs: [
      {
        q: "Do you fix appliances in the older triple-deckers near Hanover?",
        a: "Regularly. Those buildings usually have shared basement laundry that gets heavy use across a few units, so we see a lot of wear on washers and dryers there.",
      },
      {
        q: "Is Meriden's location off 91 and Route 15 convenient for a fast response?",
        a: "Yes, it's actually one of the more central towns we cover, so same-day service is common here even on short notice.",
      },
      {
        q: "What's a typical issue in the newer East Side developments?",
        a: "Ice maker and water line problems, mostly. Newer fridges have more electronics in them than the old ones did, so there's a bit more to troubleshoot.",
      },
      {
        q: "Do you service both renters and homeowners in Meriden?",
        a: "Both, and pretty evenly. We work with a handful of landlords in town who call us directly when a tenant's appliance goes down.",
      },
    ],
    whyUs: [
      {
        title: 'Same-Day Service',
        body: "Meriden sits right off 91 and Route 15, which keeps it central to our route, same-day service is common here even on short notice.",
      },
      {
        title: 'Fully Insured',
        body: "Insured techs who know Hanover's shared basement laundry setups as well as the electronics in a newer East Side fridge.",
      },
      {
        title: '90-Day Warranty',
        body: "Renter or homeowner, hundred-year-old triple-decker or five-year-old build, every Meriden repair gets the same 90-day parts and labor warranty.",
      },
      {
        title: 'OEM Parts on Board',
        body: "We carry ice maker and water line parts for the newer East Side builds, since that's the most common call in that part of town.",
      },
    ],
    neighborhoods: ['Hanover', 'East Side', 'West Side', 'South Meriden'],
  },
  {
    slug: 'wallingford',
    name: 'Wallingford',
    county: 'New Haven County',
    region: 'Greater New Haven',
    intro:
      "Wallingford sits right between Meriden and New Haven, and it's got a similar mix, older homes near the center of town and newer construction out toward Community Lake and Yalesville. We're out here often enough that a few of our regulars just text us directly when something breaks.",
    faqs: [
      {
        q: "Do you cover the Yalesville side of town as much as the center?",
        a: "Yes, both sides get about the same amount of our attention. Yalesville's grown a lot and we've got plenty of regular customers out there now.",
      },
      {
        q: "What's the most common dryer problem you see in Wallingford?",
        a: "Long dry times, almost always from a clogged vent. A lot of these older homes have longer vent runs than newer construction, so lint builds up faster.",
      },
      {
        q: "Are appointments near Community Lake harder to schedule?",
        a: "Not at all, it's a normal stop for us. Same booking process and same-day availability as the rest of town.",
      },
      {
        q: "Do you offer the same 90-day warranty here as in New Haven?",
        a: "Yes, every repair anywhere in our service area gets the same 90-day parts and labor warranty. Doesn't matter which town you're in.",
      },
    ],
    whyUs: [
      {
        title: 'Same-Day Service',
        body: "Wallingford's center and the Yalesville side get equal attention on our route, so same-day availability doesn't shift depending on which part of town you're in.",
      },
      {
        title: 'Fully Insured',
        body: "Insured techs who know the long vent runs in Wallingford's older center-of-town homes tend to clog faster than newer Community Lake construction.",
      },
      {
        title: '90-Day Warranty',
        body: "Same 90-day parts and labor warranty here as anywhere else in our service area, center of town or out toward Yalesville.",
      },
      {
        title: 'OEM Parts on Board',
        body: "We keep dryer vent kits on hand for the long-run clogging issue that's the most common Wallingford dryer complaint.",
      },
    ],
    neighborhoods: ['Yalesville', 'Community Lake', 'Wallingford Center', 'North Farms'],
  },
  {
    slug: 'hartford',
    name: 'Hartford',
    county: 'Hartford County',
    region: 'Greater Hartford',
    intro:
      "Hartford is a renter's city, and that shapes the calls. Three out of four households rent, so a lot of what we see is a landlord or property manager with a tenant who has no fridge, in a Perfect Six on Asylum Hill, a triple-decker in Frog Hollow or Parkville, or a converted office tower downtown. We drive up I-91 from the New Haven side, which puts Hartford about forty minutes from our base on a normal morning.",
    faqs: [
      {
        q: 'Can a landlord book the repair for a tenant in Hartford?',
        a: "Yes, and it's the most common way a Hartford call reaches us. The owner or manager books and pays, the tenant gives us access, and we text both sides the arrival window. The written quote goes to whoever is paying before any work starts.",
      },
      {
        q: 'My apartment is in one of the brick six-family buildings on Asylum Hill. Any access issues?',
        a: "Rarely. Those buildings have real stairwells and the appliances are standard-size, so a dolly handles anything we'd ever need to move. Most fridge, range and dishwasher repairs happen in place anyway. Let us know if the building needs a key or a buzzer code.",
      },
      {
        q: 'Do you repair the compact appliances in the converted downtown high-rises?',
        a: "We do. The office-to-apartment conversions around Main Street and Pratt Street tend to have 24-inch dishwashers, stacked ventless laundry pairs and slim refrigerators. Parts for those take an extra day sometimes, and we'll say so on the first visit rather than guess.",
      },
      {
        q: 'Is parking a problem for a service van in Frog Hollow or the South End?',
        a: "It can be tight on street-cleaning days, but we work around it the same as in New Haven. If your block has permit parking, a visitor pass or a spot in the driveway saves a few minutes. It has never stopped a repair.",
      },
    ],
    whyUs: [
      {
        title: 'Same-Day Service',
        body: "Hartford is a planned run up I-91 rather than a detour, so a morning call usually gets an afternoon window. Calls that come in after lunch are often next morning.",
      },
      {
        title: 'Fully Insured',
        body: "Property managers ask for proof of insurance before we set foot in a multi-family building. We carry it and can send the certificate before the visit.",
      },
      {
        title: '90-Day Warranty',
        body: "Same 90-day parts and labor warranty whether the appliance belongs to a homeowner in the West End or a landlord with twelve units in Barry Square.",
      },
      {
        title: 'OEM Parts on Board',
        body: "Rental units run on mid-range Whirlpool, GE and Frigidaire, so the parts that fail most on those come in the van. Specialty parts are ordered and installed on a scheduled second visit.",
      },
    ],
    neighborhoods: ['Asylum Hill', 'West End', 'Frog Hollow', 'Parkville', 'South End', 'Blue Hills', 'Downtown'],
  },
  {
    slug: 'west-hartford',
    name: 'West Hartford',
    county: 'Hartford County',
    region: 'Greater Hartford',
    intro:
      "West Hartford kitchens skew high-end. The brick colonials and Tudors between the Center and Prospect Avenue were built in the 1920s and 30s and have been renovated two or three times since, which means Sub-Zero, Wolf, Bosch and Miele in houses with original plaster walls. Elmwood and the streets off New Britain Avenue are postwar capes with more ordinary appliances. We get to both from I-84, with Bishops Corner and Blue Back Square the usual landmarks for a tech who is new to town.",
    faqs: [
      {
        q: 'Do you work on built-in Sub-Zero and Wolf appliances in West Hartford?',
        a: "Yes. Built-in refrigerators and pro ranges are a big share of our West Hartford calls. The sealed system on a Sub-Zero is a specialist job and we'll tell you up front whether it's something we fix or something the manufacturer should handle under their own program.",
      },
      {
        q: 'Our dishwasher is paneled to match the cabinets. Can you still get at it?',
        a: "Panel-ready dishwashers and fridges come apart from the front, so the cabinetry usually stays put. Tell us the brand when you book so the tech brings the right trim clips. Replacement panels are not something we supply.",
      },
      {
        q: 'Can you come to a condo near Blue Back Square?',
        a: "We can. The newer buildings around the Center have service-entrance rules and sometimes a loading dock reservation. Share the building's instructions when you book and we'll follow them.",
      },
      {
        q: 'Is the older wiring in the 1920s houses a problem for appliance repairs?',
        a: "Not for the repair itself. Where it matters is a dryer or range that trips a breaker. Our tech will tell you whether the fault is in the appliance or the circuit, and if it's the circuit we'll point you to an electrician rather than sell you a part you don't need.",
      },
    ],
    whyUs: [
      {
        title: 'Same-Day Service',
        body: "West Hartford sits right off I-84, so it fits into a Hartford-area run without much added drive time. Morning calls usually get a same-day window.",
      },
      {
        title: 'Fully Insured',
        body: "Insured techs who are used to working in finished kitchens with hardwood floors and custom cabinetry. Shoe covers and drop cloths come in on every call.",
      },
      {
        title: '90-Day Warranty',
        body: "The 90-day parts and labor warranty covers premium brands too. If a repaired Bosch or Miele unit fails the same way within 90 days, the return visit is on us.",
      },
      {
        title: 'OEM Parts on Board',
        body: "We stock the common failure parts for Bosch and KitchenAid dishwashers and for GE and Whirlpool laundry. Sub-Zero, Wolf and Miele parts are ordered by model and serial so the first return trip is the last one.",
      },
    ],
    neighborhoods: ['West Hartford Center', 'Blue Back Square', 'Bishops Corner', 'Elmwood', 'Park Road', 'Prospect Hill'],
  },
  {
    slug: 'new-britain',
    name: 'New Britain',
    county: 'Hartford County',
    region: 'Greater Hartford',
    intro:
      "New Britain built the tools that built everything else, and the housing shows its factory roots. Belvedere and the streets around Walnut Hill Park are two- and three-family homes from the Stanley Works era, Little Poland along Broad Street is dense and walkable, and the blocks near Central Connecticut State University turn over every August. Appliances in those houses are often older, hard-wearing and worth fixing. We reach New Britain by Route 9 from I-91.",
    faqs: [
      {
        q: 'Do you repair the older appliances in the two-family homes near Walnut Hill Park?',
        a: "That's most of what we see in New Britain. A twenty-year-old Kenmore or Whirlpool in a two-family house is usually a belt, a pump or a heating element away from running for years more. Parts for those are still easy to get.",
      },
      {
        q: 'I own a rental near CCSU. Can you fit a repair between tenants?',
        a: "Yes. Tell us the turnover date and we'll schedule around it. Vacant-unit visits are easier for us than occupied ones, and if the appliance should be replaced instead of repaired we'll tell you that at the diagnostic so you can decide before the next lease starts.",
      },
      {
        q: 'My dryer is in the basement of a 1920s house. Is that a problem?',
        a: "Not a problem. New Britain basements are usually dry with a bulkhead or interior stairs, and dryers that live down there mostly fail from long, lint-packed vent runs. We check the vent on every dryer call because a clogged one is the most common reason for no heat.",
      },
      {
        q: 'Do you handle Polish and European brands common in Little Poland?',
        a: "Bosch, Beko and Blomberg yes. Brands with no U.S. parts distribution we'll look at, but we're honest when a part can't be sourced, and we won't charge for a repair we can't finish.",
      },
    ],
    whyUs: [
      {
        title: 'Same-Day Service',
        body: "New Britain is a straight shot up Route 9, so it shares a route with our Berlin and Newington calls. Morning bookings typically get a same-day afternoon window.",
      },
      {
        title: 'Fully Insured',
        body: "Fully insured techs who are comfortable in older multi-family houses, narrow basement stairs included. We leave the work area the way we found it.",
      },
      {
        title: '90-Day Warranty',
        body: "A 90-day parts and labor warranty on every repair, which matters more on an older appliance where you want to know the fix will hold.",
      },
      {
        title: 'OEM Parts on Board',
        body: "The vans carry the parts that fail most on the mid-range Whirlpool, GE, Kenmore and Frigidaire units common in New Britain rentals, so most calls close in one visit.",
      },
    ],
    neighborhoods: ['Belvedere', 'Little Poland', 'Walnut Hill', 'East Side', 'South End', 'Downtown'],
  },
  {
    slug: 'newington',
    name: 'Newington',
    county: 'Hartford County',
    region: 'Greater Hartford',
    intro:
      "Newington is mostly single-family houses from the 1950s through the 70s, ranches and capes around Newington Center and split-levels up toward Cedar Mountain, with the Berlin Turnpike running down the east side. Those houses have had one or two kitchen updates, so the appliances are a mix of ten-year-old mid-range units and the occasional original. It's a quick exit off Route 9 or I-84 for us, and the Turnpike's big-box stores mean a replacement is nearby when a repair isn't worth it.",
    faqs: [
      {
        q: 'My appliance is ten years old. Is it worth repairing or should I buy new on the Turnpike?',
        a: "We'll give you a straight answer at the diagnostic. A ten-year-old refrigerator with a failed start relay or a dryer with a bad element is a cheap fix. A sealed-system failure on the same fridge usually isn't. The written quote lets you compare against a new unit before you commit.",
      },
      {
        q: 'Do you service the laundry rooms in Newington split-levels?',
        a: "Yes, and the half-flight of stairs doesn't slow us down. The common issue in those houses is a dryer vent that runs a long way to the outside wall. We check it on every no-heat call.",
      },
      {
        q: 'Can you come to a condo in Newington?',
        a: "We can. The condo complexes off Cedar Street and the Turnpike mostly have standard appliances, and we only need the unit number and any gate or lockbox details when you book.",
      },
      {
        q: 'How soon can you get to Newington?',
        a: "Same day for most morning calls. Newington sits between our Hartford and New Britain stops, so it's one of the easier Hartford County towns to slot in.",
      },
    ],
    whyUs: [
      {
        title: 'Same-Day Service',
        body: "Newington is minutes off Route 9 and I-84 and sits between our Hartford and New Britain stops, so most morning calls get a same-day window.",
      },
      {
        title: 'Fully Insured',
        body: "Insured, background-checked techs who treat a finished basement laundry room or a renovated kitchen with the same care.",
      },
      {
        title: '90-Day Warranty',
        body: "Every Newington repair carries a 90-day parts and labor warranty. If the same fault comes back inside that window, the return visit costs nothing.",
      },
      {
        title: 'OEM Parts on Board',
        body: "The vans stock the common failure parts for Whirlpool, GE, Samsung and LG, which covers most of what's in a Newington kitchen or laundry room, so the majority of calls finish in one visit.",
      },
    ],
    neighborhoods: ['Newington Center', 'Cedar Mountain', 'Maple Hill', 'Berlin Turnpike corridor', 'Mill Pond'],
  },
];

export function getCityBySlug(slug: string): City | undefined {
  return cities.find((c) => c.slug === slug);
}

export function getCitiesByRegion(region: string): City[] {
  return cities.filter((c) => c.region === region);
}

export function getAllCitySlugs(): string[] {
  return cities.map((c) => c.slug);
}

/**
 * The closest towns that have their own page, nearest first. A town page links to these
 * instead of to every page in its region, so the list is useful to someone who lives there.
 */
export function getNearestCities(city: City, limit = 6): City[] {
  const origin = MUNICIPALITY_COORDINATES[city.name as keyof typeof MUNICIPALITY_COORDINATES];
  if (!origin) return getCitiesByRegion(city.region).filter((c) => c.slug !== city.slug).slice(0, limit);

  const distance = (other: City) => {
    const point = MUNICIPALITY_COORDINATES[other.name as keyof typeof MUNICIPALITY_COORDINATES];
    if (!point) return Number.POSITIVE_INFINITY;
    // Equirectangular approximation: accurate enough to rank towns a few miles apart.
    const dLat = point[0] - origin[0];
    const dLng = (point[1] - origin[1]) * Math.cos((origin[0] * Math.PI) / 180);
    return dLat * dLat + dLng * dLng;
  };

  return cities
    .filter((c) => c.slug !== city.slug)
    .sort((a, b) => distance(a) - distance(b))
    .slice(0, limit);
}
