export type PartCategory = 'Aerodynamics' | 'Engine' | 'Chassis' | 'Safety' | 'Electronics' | 'Tires';

export interface F1CarPart {
  id: string;
  name: string;
  category: PartCategory;
  shortDescription: string;
  detailedDescription: string;
  technicalSpecs: {
    material?: string;
    weight?: string;
    dimensions?: string;
    operatingTemperature?: string;
    pressure?: string;
    power?: string;
    [key: string]: string | undefined;
  };
  function: string;
  regulations: string;
  keyFeatures: string[];
  funFact: string;
  searchTerms: string[];
}

export const f1CarParts: Record<string, F1CarPart> = {
  'front-wing': {
    id: 'front-wing',
    name: 'Front Wing',
    category: 'Aerodynamics',
    shortDescription: 'Primary aerodynamic component that generates downforce and manages airflow',
    detailedDescription: 'The front wing is the first point of contact with the air and is crucial for the car\'s aerodynamic performance. It generates downforce to keep the front of the car pressed to the track and conditions the airflow for the rest of the car. Modern F1 front wings are highly complex with multiple elements and intricate endplate designs.',
    technicalSpecs: {
      material: 'Carbon fiber composite',
      weight: '15-20 kg',
      dimensions: '1650mm wide × 330mm deep',
      maxElements: '5 elements per side'
    },
    function: 'Generates front downforce, manages tire wake, conditions airflow to rear of car',
    regulations: 'Heavily regulated by FIA with specific dimensions and element limits. Must pass crash tests.',
    keyFeatures: [
      'Multi-element design with flaps',
      'Complex endplates with vortex generators',
      'Adjustable angle for different tracks',
      'Integrated camera mountings',
      'Crash-resistant structure'
    ],
    funFact: 'A modern F1 front wing can generate over 300kg of downforce at 300km/h!',
    searchTerms: ['front wing', 'aerodynamics', 'downforce', 'endplate', 'flap', 'elements']
  },

  'rear-wing': {
    id: 'rear-wing',
    name: 'Rear Wing',
    category: 'Aerodynamics',
    shortDescription: 'Generates significant rear downforce and houses the DRS system',
    detailedDescription: 'The rear wing provides the majority of the car\'s downforce, working in conjunction with the front wing to balance the car aerodynamically. It features the Drag Reduction System (DRS) which can be opened on straights to reduce drag and increase top speed. The wing must be carefully balanced to provide maximum downforce while minimizing drag.',
    technicalSpecs: {
      material: 'Carbon fiber composite',
      weight: '25-30 kg including DRS actuator',
      dimensions: '950mm wide × 400mm tall',
      angle: 'Adjustable from 0-15 degrees'
    },
    function: 'Generates rear downforce, houses DRS system, balances car aerodynamically',
    regulations: 'Fixed dimensions and DRS zones defined by FIA. Must integrate with safety structures.',
    keyFeatures: [
      'Two-element design (main plane and flap)',
      'DRS (Drag Reduction System)',
      'Adjustable angle of attack',
      'Integrated with rear crash structure',
      'LED light mounting for wet weather'
    ],
    funFact: 'The DRS can reduce drag by up to 12% and increase straight-line speed by 10-15 km/h!',
    searchTerms: ['rear wing', 'DRS', 'drag reduction', 'downforce', 'main plane', 'flap']
  },

  'chassis': {
    id: 'chassis',
    name: 'Chassis (Monocoque)',
    category: 'Chassis',
    shortDescription: 'Carbon fiber survival cell that forms the core structure of the car',
    detailedDescription: 'The monocoque chassis is the heart of every F1 car, serving as both the structural backbone and safety cell. Made from carbon fiber composite, it must be incredibly strong to protect the driver while being as light as possible. It houses the fuel tank, driver seat, and provides mounting points for all major components including the engine, suspension, and aerodynamic elements.',
    technicalSpecs: {
      material: 'Carbon fiber honeycomb composite',
      weight: '80-90 kg',
      thickness: '20-40mm depending on area',
      crashTestForce: 'Must withstand 15G frontal impact'
    },
    function: 'Structural backbone, driver protection, component mounting, fuel storage',
    regulations: 'Must pass extensive FIA crash tests and safety requirements. Minimum weight limits apply.',
    keyFeatures: [
      'Honeycomb carbon fiber construction',
      'Integrated fuel tank (120L capacity)',
      'Driver seat molded to fit',
      'Crash-absorbing structures',
      'Multiple component mounting points'
    ],
    funFact: 'The monocoque is so strong it could support the weight of a London double-decker bus!',
    searchTerms: ['chassis', 'monocoque', 'carbon fiber', 'survival cell', 'structure', 'backbone']
  },

  'engine': {
    id: 'engine',
    name: 'Power Unit (Engine)',
    category: 'Engine',
    shortDescription: '1.6L V6 turbo hybrid power unit producing over 1000 horsepower',
    detailedDescription: 'Modern F1 power units are incredibly sophisticated 1.6-liter V6 turbocharged hybrid systems. They combine an Internal Combustion Engine (ICE) with two Energy Recovery Systems: ERS-K (kinetic) and ERS-H (heat). The entire system produces over 1000 horsepower while being highly fuel-efficient. The turbocharger and MGU-H work together to eliminate turbo lag.',
    technicalSpecs: {
      displacement: '1.6 liters',
      configuration: 'V6 90-degree',
      power: '~750hp (ICE) + 160hp (ERS) = 910+hp',
      rpm: 'Maximum 15,000 RPM',
      fuelFlow: 'Maximum 100kg/hour',
      weight: '145kg minimum'
    },
    function: 'Primary power source, energy recovery, turbocharging, hybrid assistance',
    regulations: 'Heavily regulated by FIA with fuel flow limits, component durability requirements, and homologation rules.',
    keyFeatures: [
      'Turbocharged V6 configuration',
      'ERS-K (kinetic energy recovery)',
      'ERS-H (heat energy recovery)',
      'Direct fuel injection',
      'Advanced engine management systems'
    ],
    funFact: 'F1 engines are so efficient they extract 50% of the energy from fuel - better than most road car engines!',
    searchTerms: ['engine', 'power unit', 'V6', 'turbo', 'ERS', 'hybrid', 'MGU-K', 'MGU-H']
  },

  'cockpit': {
    id: 'cockpit',
    name: 'Cockpit/Safety Cell',
    category: 'Safety',
    shortDescription: 'Driver compartment with advanced safety features and controls',
    detailedDescription: 'The cockpit is the driver\'s workspace and primary safety zone. It includes the seat molded specifically to each driver, the steering wheel with hundreds of controls, and numerous safety systems. The halo device provides additional head protection, while the seat and harness system keeps the driver secure during high-G cornering and potential crashes.',
    technicalSpecs: {
      material: 'Carbon fiber with Zylon anti-penetration panels',
      seatWidth: 'Minimum 300mm at shoulder level',
      haroWeight: '7kg titanium structure',
      extractionTime: 'Driver must be able to exit within 5 seconds'
    },
    function: 'Driver protection, control interface, crash survival, rapid extraction capability',
    regulations: 'Strict FIA safety requirements for dimensions, materials, and extraction procedures.',
    keyFeatures: [
      'Halo head protection device',
      'Custom-molded seat',
      '6-point racing harness',
      'Quick-release steering wheel',
      'Fire suppression system'
    ],
    funFact: 'The Halo can withstand the weight of a London bus falling on top of it!',
    searchTerms: ['cockpit', 'halo', 'safety cell', 'driver seat', 'harness', 'protection']
  },

  'front-wheels': {
    id: 'front-wheels',
    name: 'Front Wheels',
    category: 'Tires',
    shortDescription: 'Lightweight wheels designed for optimal heat dissipation and aerodynamics',
    detailedDescription: 'F1 wheels are marvels of engineering, designed to be as light as possible while handling enormous forces. Front wheels are smaller than rear wheels and feature complex internal structures for cooling brake components. They must work perfectly with the tire compounds and survive kerb strikes and debris impacts.',
    technicalSpecs: {
      material: 'Forged aluminum alloy',
      diameter: '330mm (13 inches)',
      width: '230mm front',
      weight: '8.5kg per wheel',
      rimThickness: 'Minimum 3mm'
    },
    function: 'Power transmission, brake cooling, aerodynamic efficiency, tire mounting',
    regulations: 'Standardized dimensions and materials. Must pass impact and fatigue tests.',
    keyFeatures: [
      'Lightweight forged construction',
      'Aerodynamic spoke design',
      'Brake cooling channels',
      'Quick-change wheel nuts',
      'Impact-resistant rim design'
    ],
    funFact: 'F1 wheels can be changed in under 3 seconds during a pit stop!',
    searchTerms: ['wheels', 'rims', 'front wheels', 'aluminum', 'cooling', 'aerodynamic']
  },

  'rear-wheels': {
    id: 'rear-wheels',
    name: 'Rear Wheels',
    category: 'Tires',
    shortDescription: 'Larger rear wheels optimized for power delivery and traction',
    detailedDescription: 'Rear wheels are wider than front wheels to accommodate larger tires for better traction and power delivery. They must handle the enormous torque from the power unit while maintaining perfect balance at high speeds. Like front wheels, they feature sophisticated cooling designs and must be extremely lightweight.',
    technicalSpecs: {
      material: 'Forged aluminum alloy',
      diameter: '330mm (13 inches)',
      width: '370mm rear',
      weight: '9.5kg per wheel',
      torqueCapacity: 'Over 500 Nm'
    },
    function: 'Power transmission to track, brake cooling, traction optimization, aerodynamic efficiency',
    regulations: 'Standardized with front wheels but different width specifications.',
    keyFeatures: [
      'Wider design for better traction',
      'Enhanced spoke structure',
      'Superior brake cooling',
      'High torque capacity',
      'Optimized for power delivery'
    ],
    funFact: 'Rear wheels experience forces equivalent to several tons during hard acceleration!',
    searchTerms: ['rear wheels', 'power delivery', 'traction', 'wide wheels', 'torque', 'acceleration']
  },

  'sidepods': {
    id: 'sidepods',
    name: 'Sidepods',
    category: 'Aerodynamics',
    shortDescription: 'Aerodynamic bodywork housing cooling systems and fuel storage',
    detailedDescription: 'Sidepods are crucial aerodynamic elements that house the car\'s cooling systems while managing airflow around the vehicle. They contain radiators for engine cooling, oil cooling, and other systems. Their shape is carefully designed to minimize drag while providing necessary cooling and creating beneficial aerodynamic effects for the rear wing and diffuser.',
    technicalSpecs: {
      material: 'Carbon fiber composite bodywork',
      coolingCapacity: 'Up to 100kW heat rejection',
      airflowVolume: '15-20 cubic meters per second',
      internalVolume: 'Varies by cooling requirements'
    },
    function: 'Engine cooling, oil cooling, aerodynamic flow management, structural integration',
    regulations: 'Shape and size regulated by FIA aerodynamic rules and safety requirements.',
    keyFeatures: [
      'Integrated cooling radiators',
      'Aerodynamic shaping',
      'Heat exchanger mounting',
      'Airflow conditioning',
      'Crash-absorbing structures'
    ],
    funFact: 'Sidepods can reject enough heat to warm an entire house during a race!',
    searchTerms: ['sidepods', 'cooling', 'radiators', 'airflow', 'heat rejection', 'bodywork']
  },

  'floor': {
    id: 'floor',
    name: 'Floor/Underbody',
    category: 'Aerodynamics',
    shortDescription: 'Sophisticated underbody aerodynamics generating ground effect downforce',
    detailedDescription: 'The floor is one of the most important aerodynamic components, featuring complex tunnels and channels that create ground effect. This generates significant downforce by accelerating air under the car and creating low pressure. The floor works with the diffuser at the rear to create a powerful aerodynamic system that can generate more downforce than the wings.',
    technicalSpecs: {
      material: 'Carbon fiber with protective skid blocks',
      area: 'Approximately 3.5 square meters',
      groundClearance: '50mm minimum ride height',
      skidBlockWear: 'Maximum 1mm per race'
    },
    function: 'Ground effect downforce generation, airflow management, underbody protection',
    regulations: 'Strict rules on dimensions, ride height, and skid block specifications.',
    keyFeatures: [
      'Venturi tunnel design',
      'Ground effect generation',
      'Titanium skid blocks',
      'Edge wing elements',
      'Diffuser integration'
    ],
    funFact: 'The floor can generate 60-70% of the car\'s total downforce through ground effect!',
    searchTerms: ['floor', 'underbody', 'ground effect', 'venturi', 'diffuser', 'downforce']
  },

  'drs': {
    id: 'drs',
    name: 'DRS (Drag Reduction System)',
    category: 'Aerodynamics',
    shortDescription: 'Moveable rear wing flap system for overtaking assistance',
    detailedDescription: 'DRS is a driver-controlled system that opens the rear wing flap to reduce drag and increase straight-line speed for overtaking. It can only be used in designated DRS zones when a driver is within one second of the car ahead. The system is automatically disabled when the driver brakes or goes off the racing line.',
    technicalSpecs: {
      activation: 'Within 1 second of car ahead',
      dragReduction: '10-12% reduction',
      speedIncrease: '10-15 km/h on straights',
      actuationTime: 'Less than 0.4 seconds',
      zones: '1-3 per circuit'
    },
    function: 'Drag reduction, overtaking assistance, strategic racing element',
    regulations: 'Usage restricted to designated zones and conditions. Automatic safety overrides.',
    keyFeatures: [
      'Hydraulic actuation system',
      'Automatic safety overrides',
      'Zone-specific activation',
      'Proximity-based enabling',
      'Instant deactivation on braking'
    ],
    funFact: 'DRS was introduced in 2011 to increase overtaking opportunities and make racing more exciting!',
    searchTerms: ['DRS', 'drag reduction', 'overtaking', 'rear wing', 'flap', 'zones']
  },

  'suspension': {
    id: 'suspension',
    name: 'Suspension System',
    category: 'Chassis',
    shortDescription: 'Advanced multi-link suspension optimized for aerodynamic and handling balance',
    detailedDescription: 'F1 suspension systems are incredibly sophisticated, featuring pushrod or pullrod designs with complex geometry. They must balance aerodynamic requirements (maintaining consistent ride height) with mechanical grip and driver comfort. Modern systems include active damping and precise geometry to optimize tire contact patches and aerodynamic efficiency.',
    technicalSpecs: {
      design: 'Pushrod/pullrod multi-link',
      material: 'Carbon fiber and titanium components',
      adjustability: 'Camber, toe, ride height, springs, dampers',
      wheelTravel: 'Approximately 100mm total travel',
      weight: '15-25kg per corner'
    },
    function: 'Wheel control, ride height maintenance, mechanical grip optimization, aerodynamic stability',
    regulations: 'No active suspension systems allowed. Springs and dampers must be passive.',
    keyFeatures: [
      'Multi-link geometry',
      'Precision-adjustable components',
      'Lightweight construction',
      'Aerodynamically integrated',
      'High-frequency damping control'
    ],
    funFact: 'F1 suspension must handle forces over 4G while maintaining millimeter precision!',
    searchTerms: ['suspension', 'pushrod', 'pullrod', 'dampers', 'springs', 'geometry', 'handling']
  },

  'electronics': {
    id: 'electronics',
    name: 'Electronics/ECU',
    category: 'Electronics',
    shortDescription: 'Standardized electronic control unit managing all car systems',
    detailedDescription: 'The Electronic Control Unit (ECU) is the brain of the F1 car, supplied by McLaren Applied Technologies to ensure standardization. It controls engine management, data logging, telemetry transmission, and safety systems. The ECU processes thousands of sensor inputs per second and manages complex hybrid systems while ensuring compliance with technical regulations.',
    technicalSpecs: {
      supplier: 'McLaren Applied Technologies',
      processingPower: 'Over 100 million calculations per second',
      dataChannels: '300+ sensor inputs',
      memoryCapacity: '2GB on-board storage',
      telemetryRate: 'Up to 1000 Hz transmission'
    },
    function: 'Engine management, data acquisition, telemetry, safety system control, regulation compliance',
    regulations: 'Standardized unit to prevent excessive development costs and ensure fair competition.',
    keyFeatures: [
      'Standardized across all teams',
      'Real-time engine optimization',
      'Comprehensive data logging',
      'Safety system integration',
      'Wireless telemetry transmission'
    ],
    funFact: 'The ECU logs over 100GB of data during a single race weekend!',
    searchTerms: ['ECU', 'electronics', 'engine management', 'telemetry', 'data', 'sensors', 'McLaren']
  },

  'fuel-system': {
    id: 'fuel-system',
    name: 'Fuel System',
    category: 'Engine',
    shortDescription: 'High-pressure fuel delivery system with integrated safety features',
    detailedDescription: 'The fuel system delivers precisely metered fuel to the engine under high pressure while meeting strict safety requirements. It includes fuel pumps, filters, pressure regulators, and safety systems. The fuel tank is integrated into the monocoque structure and features multiple safety cells to prevent fuel spillage in crashes.',
    technicalSpecs: {
      tankCapacity: '110kg maximum fuel load',
      fuelPressure: 'Up to 500 bar injection pressure',
      fuelFlow: 'Maximum 100kg/hour regulated',
      pumpCapacity: '300+ liters per hour',
      material: 'Kevlar-lined safety cells'
    },
    function: 'Fuel storage, high-pressure delivery, flow regulation, safety containment',
    regulations: 'Strict fuel flow limits, safety requirements, and fuel specification compliance.',
    keyFeatures: [
      'Multi-cell safety tank design',
      'High-pressure delivery system',
      'Fuel flow measurement',
      'Crash-resistant construction',
      'Automated safety shutoffs'
    ],
    funFact: 'F1 cars use about 3 liters of fuel per kilometer at race pace!',
    searchTerms: ['fuel system', 'fuel tank', 'injection', 'pressure', 'safety cells', 'flow rate']
  },

  'brakes': {
    id: 'brakes',
    name: 'Brake System',
    category: 'Chassis',
    shortDescription: 'Carbon-carbon disc brakes with advanced cooling and materials',
    detailedDescription: 'F1 brake systems use carbon-carbon disc brakes that can withstand temperatures over 1000°C. The system includes large ventilated discs, multi-piston calipers, and sophisticated brake-by-wire technology. Brakes must decelerate the car from 300+ km/h to corner speeds while maintaining consistency and driver feel.',
    technicalSpecs: {
      discMaterial: 'Carbon-carbon composite',
      frontDiscSize: '330mm diameter × 32mm thick',
      rearDiscSize: '330mm diameter × 32mm thick',
      operatingTemp: '300-1000°C',
      decelerationForce: 'Up to 6G deceleration',
      caliberPistons: '6 front, 4 rear pistons'
    },
    function: 'Vehicle deceleration, heat dissipation, brake balance control, energy recovery integration',
    regulations: 'Disc size limits, material restrictions, brake-by-wire regulations.',
    keyFeatures: [
      'Carbon-carbon disc construction',
      'Advanced cooling ducts',
      'Multi-piston calipers',
      'Brake-by-wire system',
      'Energy recovery integration'
    ],
    funFact: 'F1 brakes can stop a car from 200km/h to 0 in just 4 seconds and 65 meters!',
    searchTerms: ['brakes', 'carbon-carbon', 'discs', 'calipers', 'cooling', 'deceleration', 'temperature']
  },

  'steering-wheel': {
    id: 'steering-wheel',
    name: 'Steering Wheel',
    category: 'Electronics',
    shortDescription: 'Multi-function control center with dozens of switches and displays',
    detailedDescription: 'The F1 steering wheel is a complex control interface featuring dozens of buttons, switches, rotary controls, and a digital display. It controls everything from engine mapping and brake balance to DRS activation and radio communication. Each wheel is custom-made for the driver and can cost over $100,000.',
    technicalSpecs: {
      weight: '1.3-1.5kg',
      controls: '20+ buttons and switches',
      display: 'High-resolution LCD screen',
      material: 'Carbon fiber with custom grips',
      quickRelease: 'Safety quick-release mechanism',
      cost: '$80,000-$100,000+'
    },
    function: 'Vehicle control, system management, driver interface, data display, communication',
    regulations: 'Safety requirements for quick-release and impact resistance.',
    keyFeatures: [
      'Custom driver ergonomics',
      'Integrated display screen',
      'Quick-release safety mechanism',
      'Paddle shift controls',
      'Multi-function rotary switches'
    ],
    funFact: 'Drivers can adjust over 20 different car settings without taking their hands off the wheel!',
    searchTerms: ['steering wheel', 'controls', 'buttons', 'display', 'paddle shift', 'quick release']
  },

  'exhaust': {
    id: 'exhaust',
    name: 'Exhaust System',
    category: 'Engine',
    shortDescription: 'High-temperature exhaust system optimized for performance and sound',
    detailedDescription: 'The exhaust system manages hot gases from the engine while contributing to the car\'s aerodynamics and distinctive sound. Modern systems include complex manifolds, catalytic converters for emissions compliance, and carefully tuned exit geometries. The system must handle extreme temperatures while being as lightweight as possible.',
    technicalSpecs: {
      material: 'Inconel superalloy',
      temperature: 'Up to 1000°C at turbine',
      exhaustVelocity: '600+ m/s at full power',
      weight: '15-20kg total system',
      catalyticConverter: 'Required for emissions compliance'
    },
    function: 'Hot gas evacuation, emissions control, aerodynamic contribution, sound generation',
    regulations: 'Noise limits, emissions requirements, safety positioning rules.',
    keyFeatures: [
      'High-temperature materials',
      'Complex manifold design',
      'Emissions compliance systems',
      'Aerodynamic integration',
      'Distinctive F1 sound'
    ],
    funFact: 'F1 exhaust gases can reach temperatures hot enough to melt aluminum!',
    searchTerms: ['exhaust', 'manifold', 'emissions', 'temperature', 'sound', 'gases', 'Inconel']
  },

  'nose-cone': {
    id: 'nose-cone',
    name: 'Nose Cone',
    category: 'Safety',
    shortDescription: 'Crash-absorbing nose structure with integrated aerodynamics',
    detailedDescription: 'The nose cone is a critical safety component designed to absorb impact energy in frontal crashes while housing aerodynamic elements and the front wing mounting points. It must pass stringent crash tests and deform in a controlled manner to protect the driver. The nose also plays an important aerodynamic role in conditioning airflow.',
    technicalSpecs: {
      material: 'Carbon fiber with aluminum honeycomb core',
      crashAbsorption: 'Must absorb 200kJ of energy',
      weight: '15-25kg',
      impactForce: 'Must withstand 15G deceleration',
      length: 'Approximately 1000mm'
    },
    function: 'Crash protection, energy absorption, aerodynamic conditioning, front wing mounting',
    regulations: 'Must pass FIA crash tests with specific deformation requirements.',
    keyFeatures: [
      'Controlled deformation zones',
      'High energy absorption',
      'Aerodynamic shaping',
      'Camera mounting points',
      'Front wing attachment'
    ],
    funFact: 'The nose cone can absorb the energy equivalent to a small car hitting a wall at 50km/h!',
    searchTerms: ['nose cone', 'crash protection', 'impact', 'deformation', 'safety', 'front wing mount']
  },

  'halo': {
    id: 'halo',
    name: 'Halo Safety Device',
    category: 'Safety',
    shortDescription: 'Titanium head protection device preventing debris and impact injuries',
    detailedDescription: 'The Halo is a life-saving titanium structure that protects the driver\'s head from large debris and in rollover accidents. Introduced in 2018, it can withstand the weight of a London bus and has already prevented serious injuries in multiple incidents. Despite initial resistance, it\'s now considered one of the most important safety innovations in F1.',
    technicalSpecs: {
      material: 'Grade 5 titanium alloy',
      weight: '7kg',
      loadCapacity: '125kN vertical load',
      thickness: '10mm titanium tube',
      dimensions: '550mm width × 650mm length'
    },
    function: 'Head protection, debris deflection, rollover protection, structural reinforcement',
    regulations: 'Mandatory since 2018, must pass stringent FIA impact tests.',
    keyFeatures: [
      'Three-point mounting system',
      'Curved deflection surface',
      'Quick access for marshals',
      'Minimal vision obstruction',
      'Integrated into monocoque'
    ],
    funFact: 'The Halo has already saved multiple drivers\' lives, including Romain Grosjean in his 2020 Bahrain GP crash!',
    searchTerms: ['halo', 'head protection', 'titanium', 'safety device', 'debris', 'rollover']
  },

  'front-suspension': {
    id: 'front-suspension',
    name: 'Front Suspension',
    category: 'Chassis',
    shortDescription: 'Precision front suspension optimized for aerodynamics and handling',
    detailedDescription: 'The front suspension manages the front wheels while maintaining optimal aerodynamic ride height and handling characteristics. Modern F1 front suspension features pushrod or pullrod designs with sophisticated geometry to maximize tire contact patch and minimize aerodynamic disruption.',
    technicalSpecs: {
      design: 'Pushrod/pullrod multi-link',
      material: 'Carbon fiber wishbones, titanium joints',
      adjustability: 'Camber, toe, caster, ride height',
      wheelTravel: '80-100mm total travel',
      weight: '12-18kg per side'
    },
    function: 'Front wheel control, aerodynamic stability, mechanical grip optimization, steering precision',
    regulations: 'No active systems allowed, geometry restrictions apply.',
    keyFeatures: [
      'Lightweight carbon construction',
      'Precise geometric control',
      'Aerodynamic integration',
      'High-frequency damping',
      'Adjustable parameters'
    ],
    funFact: 'Front suspension geometry can be adjusted to millimeter precision for different track characteristics!',
    searchTerms: ['front suspension', 'pushrod', 'pullrod', 'wishbone', 'camber', 'toe', 'handling']
  },

  'rear-suspension': {
    id: 'rear-suspension',
    name: 'Rear Suspension',
    category: 'Chassis',
    shortDescription: 'Rear suspension system managing power delivery and aerodynamic balance',
    detailedDescription: 'The rear suspension controls the rear wheels while handling massive power delivery forces and maintaining aerodynamic stability. It must balance mechanical grip for acceleration and braking with aerodynamic requirements for the diffuser and rear wing performance.',
    technicalSpecs: {
      design: 'Pushrod/pullrod multi-link',
      material: 'Carbon fiber and titanium construction',
      torqueCapacity: '500+ Nm power delivery',
      adjustability: 'Camber, toe, ride height, anti-roll',
      wheelTravel: '90-110mm total travel'
    },
    function: 'Power transmission, traction optimization, aerodynamic balance, braking stability',
    regulations: 'Passive systems only, no active control allowed.',
    keyFeatures: [
      'High torque capacity',
      'Power delivery optimization',
      'Aerodynamic integration',
      'Adjustable geometry',
      'Lightweight construction'
    ],
    funFact: 'Rear suspension must handle acceleration forces that could lift the front wheels off the ground!',
    searchTerms: ['rear suspension', 'power delivery', 'traction', 'torque', 'acceleration', 'geometry']
  },

  'bargeboard': {
    id: 'bargeboard',
    name: 'Bargeboard',
    category: 'Aerodynamics',
    shortDescription: 'Complex aerodynamic vanes managing airflow around the sidepods',
    detailedDescription: 'Bargeboards are intricate aerodynamic devices positioned ahead of the sidepods to condition and direct airflow. They create vortices and manage the turbulent air from the front wheels, helping to seal the floor and improve overall aerodynamic efficiency. Their complex shapes are the result of extensive CFD and wind tunnel development.',
    technicalSpecs: {
      material: 'Carbon fiber composite',
      complexity: '50+ individual elements possible',
      height: 'Maximum 300mm above reference plane',
      position: 'Between front wheel and sidepod',
      weight: '2-5kg total'
    },
    function: 'Airflow conditioning, vortex generation, floor sealing, sidepod flow management',
    regulations: 'Heavily regulated dimensions and positioning by FIA aerodynamic rules.',
    keyFeatures: [
      'Complex multi-element design',
      'Vortex generation',
      'Flow conditioning',
      'Lightweight construction',
      'Aerodynamic optimization'
    ],
    funFact: 'Bargeboards can have over 50 individual aerodynamic elements in their design!',
    searchTerms: ['bargeboard', 'vanes', 'aerodynamics', 'vortex', 'airflow', 'conditioning']
  },

  'air-intake': {
    id: 'air-intake',
    name: 'Air Intake',
    category: 'Engine',
    shortDescription: 'Engine air intake system providing clean, high-flow air to the power unit',
    detailedDescription: 'The air intake system feeds the engine with clean, high-volume air while being positioned to minimize aerodynamic disruption. It includes filters to protect the engine from debris and is carefully shaped to maintain airflow efficiency. The intake design balances engine breathing requirements with aerodynamic performance.',
    technicalSpecs: {
      airFlow: '15-20 cubic meters per second',
      filtration: 'Multi-stage debris filtering',
      material: 'Carbon fiber ducting',
      volume: 'Optimized for engine breathing',
      position: 'Above driver head for clean air'
    },
    function: 'Engine air supply, debris filtering, airflow optimization, engine breathing',
    regulations: 'Position and size regulated for safety and aerodynamic fairness.',
    keyFeatures: [
      'High-flow design',
      'Debris protection',
      'Aerodynamic efficiency',
      'Clean air positioning',
      'Lightweight construction'
    ],
    funFact: 'The air intake can flow enough air to completely ventilate a small room every second!',
    searchTerms: ['air intake', 'engine breathing', 'airflow', 'filtration', 'debris', 'induction']
  },

  'mirrors': {
    id: 'mirrors',
    name: 'Mirrors',
    category: 'Safety',
    shortDescription: 'Aerodynamically integrated mirrors providing essential driver visibility',
    detailedDescription: 'F1 mirrors must provide adequate rear visibility while minimizing aerodynamic disruption. They are integrated into the sidepod or cockpit area and feature aerodynamic shaping to reduce drag. The mirrors must meet strict visibility requirements while being positioned to avoid interfering with aerodynamic flow.',
    technicalSpecs: {
      material: 'Carbon fiber housing, glass mirror',
      mirrorArea: 'Minimum 120 square cm reflective area',
      mounting: 'Integrated into bodywork',
      adjustability: 'Driver-adjustable position',
      weight: '200-400g per mirror'
    },
    function: 'Rear visibility, safety awareness, situational awareness, race positioning',
    regulations: 'Minimum size and positioning requirements for adequate visibility.',
    keyFeatures: [
      'Aerodynamic integration',
      'Required visibility area',
      'Lightweight construction',
      'Vibration resistance',
      'Adjustable positioning'
    ],
    funFact: 'F1 mirrors must provide clear visibility even at 300+ km/h with significant aerodynamic forces!',
    searchTerms: ['mirrors', 'visibility', 'rear view', 'safety', 'aerodynamic', 'positioning']
  }
};

export const partCategories: PartCategory[] = [
  'Aerodynamics',
  'Engine', 
  'Chassis',
  'Safety',
  'Electronics',
  'Tires'
];

export const getPartsByCategory = (category: PartCategory): F1CarPart[] => {
  return Object.values(f1CarParts).filter(part => part.category === category);
};

export const searchParts = (query: string): F1CarPart[] => {
  const lowercaseQuery = query.toLowerCase();
  return Object.values(f1CarParts).filter(part => 
    part.name.toLowerCase().includes(lowercaseQuery) ||
    part.shortDescription.toLowerCase().includes(lowercaseQuery) ||
    part.searchTerms.some(term => term.toLowerCase().includes(lowercaseQuery))
  );
};

export const getRandomPart = (): F1CarPart => {
  const parts = Object.values(f1CarParts);
  return parts[Math.floor(Math.random() * parts.length)];
};