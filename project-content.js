// Project additions and updated galleries. Existing repository links stay in projects-data.js.
(() => {
  const updates = [
  {
    "id": "cold-store-simulation",
    "title": "Cold store simulation",
    "date": "2026-12",
    "area": "Simulation",
    "tags": [
      "MATLAB",
      "Monte Carlo"
    ],
    "summary": "Can a thermostat keep a cold store within temperature limits while running the cooler less often?",
    "overview": "We compared two cooling strategies over 2,500 paired simulated days at each of two noise levels.",
    "image": "assets/cold-0.png",
    "imageAlt": "A simulated day at each noise level. Both controllers faced the same temperature shocks.",
    "caption": "A simulated day at each noise level. Both controllers faced the same temperature shocks.",
    "gallery": [
      {
        "src": "assets/cold-store.png",
        "alt": "Share of readings outside the target range of −22 to −18 °C.",
        "caption": "Share of readings outside the target range of −22 to −18 °C."
      }
    ],
    "sections": [
      {
        "heading": "Results",
        "text": "At the higher noise level, switching to a thermostat cut the share of readings outside the target range from 52.4% to 5.9%. The cooler ran for about 30 fewer minutes per simulated day."
      },
      {
        "heading": "How we tested it",
        "text": "A timer alternated two hours off and two hours on. The thermostat switched on at −19 °C and off at −21 °C. We used the same Brownian increments for each pair of days and estimated 95% confidence intervals for the differences."
      },
      {
        "heading": "My contribution",
        "text": "I developed and ran the MATLAB model, implemented both control rules and checked the simulation against known cases. We reviewed the results and prepared the presentation together, with AI assistance for code, interpretation and presentation."
      },
      {
        "heading": "Scope",
        "text": "Each day started at −21 °C. Energy use over longer periods would depend on the starting temperature and the actual cooling equipment."
      }
    ]
  },
  {
    "id": "data-visualisation",
    "title": "Visualising Swedish data",
    "date": "2026-03",
    "area": "Data analysis",
    "tags": [
      "R",
      "ggplot2",
      "sf"
    ],
    "summary": "Maps of population change in Skåne and charts of Swedish electricity demand and prices.",
    "overview": "How does the morning rise in electricity use differ between weekdays and weekends? I grouped hourly observations by day type to compare the two curves.",
    "image": "assets/vis-5.png",
    "imageAlt": "Average Swedish electricity use by hour on weekdays and weekends in 2024.",
    "caption": "Average Swedish electricity use by hour on weekdays and weekends in 2024.",
    "gallery": [
      {
        "src": "assets/vis-3.png",
        "alt": "Average electricity use across all days, grouped by hour.",
        "caption": "Average electricity use across all days, grouped by hour."
      },
      {
        "src": "assets/vis-0.png",
        "alt": "Population by municipality in Skåne, 2024.",
        "caption": "Population by municipality in Skåne, 2024."
      },
      {
        "src": "assets/vis-2.png",
        "alt": "Percentage change in population from 2023 to 2024.",
        "caption": "Percentage change in population from 2023 to 2024."
      },
      {
        "src": "assets/vis-6.png",
        "alt": "Hourly electricity prices by bidding area. Points show individual observations.",
        "caption": "Hourly electricity prices by bidding area. Points show individual observations."
      },
      {
        "src": "assets/vis-8.png",
        "alt": "Price movements in the four Swedish bidding areas during 2024.",
        "caption": "Price movements in the four Swedish bidding areas during 2024."
      },
      {
        "src": "assets/omxs30-weekly.gif",
        "alt": "Animated line chart of weekly OMXS30 returns.",
        "caption": "Weekly OMXS30 returns, animated with gganimate in R."
      }
    ],
    "sections": [
      {
        "heading": "Demand patterns",
        "text": "Weekday demand rose earlier in the morning. The evening peaks were closer together. Averaging all days into one curve obscured that difference."
      },
      {
        "heading": "Mapping change",
        "text": "I joined municipal boundaries to population records and mapped both totals and percentage changes. The second map highlights growth and decline even in smaller municipalities."
      }
    ]
  },
  {
    "id": "linear-programming",
    "title": "Portfolio optimisation",
    "date": "2025-11",
    "area": "Optimisation",
    "tags": [
      "MATLAB",
      "Linear programming"
    ],
    "summary": "How do step size and a higher return requirement affect the risk of a model portfolio?",
    "overview": "I used a conditional gradient method to minimise portfolio variance under two minimum return requirements.",
    "image": "assets/lp-7-0.png",
    "imageAlt": "Risk across iterations for the baseline return requirement.",
    "caption": "Risk across iterations for the baseline return requirement.",
    "gallery": [
      {
        "src": "assets/lp-10-0.png",
        "alt": "The same step-size comparison under a higher return requirement.",
        "caption": "The same step-size comparison under a higher return requirement."
      }
    ],
    "sections": [
      {
        "heading": "Method",
        "text": "At each iteration, MATLAB’s linprog solved a linear approximation of the objective. I compared constant steps, a decreasing schedule and a line search."
      },
      {
        "heading": "Results",
        "text": "In these experiments, constant steps caused oscillations. The decreasing schedule and line search converged more consistently. The higher return requirement produced a more concentrated portfolio with higher variance."
      }
    ]
  },
  {
    "id": "disk-packing",
    "title": "Circle packing",
    "date": "2025-11",
    "area": "Optimisation",
    "tags": [
      "MATLAB",
      "fmincon"
    ],
    "summary": "Fitting up to 40 disks inside a circle, with and without a square obstacle.",
    "overview": "How small can a circular container be while keeping every disk inside and preventing overlaps?",
    "image": "assets/lab2-5-0.png",
    "imageAlt": "40 unit disks in a container of radius 7.1238.",
    "caption": "40 unit disks in a container of radius 7.1238.",
    "gallery": [
      {
        "src": "assets/lab2-4-0.png",
        "alt": "38 unit disks. The best radius found was 6.9619.",
        "caption": "38 unit disks. The best radius found was 6.9619."
      },
      {
        "src": "assets/lab2-4-1.png",
        "alt": "39 unit disks. The best radius found was 7.0579.",
        "caption": "39 unit disks. The best radius found was 7.0579."
      },
      {
        "src": "assets/lab2-6-0.png",
        "alt": "10 unit disks and a square with side length 2.",
        "caption": "10 unit disks and a square with side length 2."
      },
      {
        "src": "assets/lab2-7-0.png",
        "alt": "12 unit disks and a square.",
        "caption": "12 unit disks and a square."
      },
      {
        "src": "assets/lab2-7-1.png",
        "alt": "16 unit disks and a square.",
        "caption": "16 unit disks and a square."
      },
      {
        "src": "assets/lab2-8-0.png",
        "alt": "18 unit disks and a square.",
        "caption": "18 unit disks and a square."
      },
      {
        "src": "assets/lab2-8-1.png",
        "alt": "36 unit disks and a square. The shapes occupy about 81.2% of the container.",
        "caption": "36 unit disks and a square. The shapes occupy about 81.2% of the container."
      },
      {
        "src": "assets/lab2-10-0.png",
        "alt": "19 variable radii chosen to maximise total circumference.",
        "caption": "19 variable radii chosen to maximise total circumference."
      },
      {
        "src": "assets/lab2-11-0.png",
        "alt": "26 circles with variable radii.",
        "caption": "26 circles with variable radii."
      },
      {
        "src": "assets/lab2-11-1.png",
        "alt": "33 circles with variable radii.",
        "caption": "33 circles with variable radii."
      }
    ],
    "sections": [
      {
        "heading": "Modelling the geometry",
        "text": "I represented each disk by its centre and used distance constraints to prevent overlap. A second model added a movable square. A third varied the radii to maximise total circumference."
      },
      {
        "heading": "Results",
        "text": "The best layout I found for 40 unit disks covered 78.8% of its container. Different starting positions can lead to different local optima, so the search gives no guarantee of a global minimum."
      }
    ]
  },
  {
    "id": "polygon-area",
    "title": "Maximum-area polygons",
    "date": "2025-10",
    "area": "Optimisation",
    "tags": [
      "MATLAB",
      "KKT conditions"
    ],
    "summary": "Finding the largest possible area for a polygon with fixed side lengths.",
    "overview": "I compared six sets of side lengths to see how the geometry and the numerical solver affected the solution.",
    "image": "assets/lab1-11-0.png",
    "imageAlt": "Case 4. Pentagon with the fitted circles.",
    "caption": "Case 4. Pentagon with the fitted circles.",
    "gallery": [
      {
        "src": "assets/lab1-12-0.png",
        "alt": "Case 5. Pentagon with the fitted circles.",
        "caption": "Case 5. Pentagon with the fitted circles."
      },
      {
        "src": "assets/lab1-13-0.png",
        "alt": "Case 6. Pentagon with the fitted circles.",
        "caption": "Case 6. Pentagon with the fitted circles."
      },
      {
        "src": "assets/lab1-7-0.png",
        "alt": "Case 1. Quadrilateral with the fitted circles.",
        "caption": "Case 1. Quadrilateral with the fitted circles."
      },
      {
        "src": "assets/lab1-8-0.png",
        "alt": "Case 2. Quadrilateral with the fitted circles.",
        "caption": "Case 2. Quadrilateral with the fitted circles."
      },
      {
        "src": "assets/lab1-10-0.png",
        "alt": "Case 3. Quadrilateral with the fitted circles.",
        "caption": "Case 3. Quadrilateral with the fitted circles."
      }
    ],
    "sections": [
      {
        "heading": "Solver choice",
        "text": "A Newton method worked well for the quadrilaterals. For the pentagons I switched to fmincon and computed the Lagrange multipliers after solving for the vertices."
      },
      {
        "heading": "Checks",
        "text": "I checked side lengths, stationarity and the reduced Hessian. The vertices lay close to a common circle, including the case with very uneven side lengths."
      }
    ]
  },
  {
    "id": "constrained-optimisation",
    "title": "Distances and duality",
    "date": "2025-10",
    "area": "Optimisation",
    "tags": [
      "MATLAB",
      "Convex analysis"
    ],
    "summary": "Finding the closest point on an ellipse to the horizontal axis and checking the solution through duality.",
    "overview": "I solved the constrained distance problem analytically, then used MATLAB to plot the geometry and the dual objective.",
    "image": "assets/exam-8-0.png",
    "imageAlt": "The green segment connects the nearest point on the ellipse to the horizontal axis.",
    "caption": "The green segment connects the nearest point on the ellipse to the horizontal axis.",
    "gallery": [
      {
        "src": "assets/exam-9-0.png",
        "alt": "The maximum of the dual function for the ellipse problem.",
        "caption": "The maximum of the dual function for the ellipse problem."
      },
      {
        "src": "assets/exam-14-0.png",
        "alt": "A separate relaxation problem with a change in the active constraint.",
        "caption": "A separate relaxation problem with a change in the active constraint."
      }
    ],
    "sections": [
      {
        "heading": "Geometric check",
        "text": "The nearest point has a vertical coordinate of 2 − 3/√12, giving a minimum distance of about 1.134 units."
      },
      {
        "heading": "Duality",
        "text": "I compared the squared distance with the dual objective at its maximum. The two values agree, providing an optimality check."
      }
    ]
  },
  {
    "id": "markov-maze",
    "title": "Random walks in a maze",
    "date": "2025-08",
    "area": "Simulation",
    "tags": [
      "MATLAB",
      "Markov chains"
    ],
    "summary": "Why does a random walker visit the centre twice as often as any one corner?",
    "overview": "At every step, a walker chooses uniformly among adjacent cells in a three-by-three grid.",
    "image": "assets/maze-visits.png",
    "imageAlt": "Python reconstruction. Visit frequencies from 100,000 steps compared with the stationary distribution.",
    "caption": "Python reconstruction. Visit frequencies from 100,000 steps compared with the stationary distribution.",
    "gallery": [
      {
        "src": "assets/maze-return.png",
        "alt": "Python reconstruction. First return times to the centre over 1,000 trials.",
        "caption": "Python reconstruction. First return times to the centre over 1,000 trials."
      }
    ],
    "sections": [
      {
        "heading": "Stationary distribution",
        "text": "The centre has four neighbours and each corner has two. The stationary probability is proportional to the number of neighbours, giving 1/6 for the centre and 1/12 for each corner."
      },
      {
        "heading": "Return times",
        "text": "The expected return time to the centre is six steps. Returns always take an even number of steps because each move changes the colour of the square on a checkerboard."
      },
      {
        "heading": "Figures",
        "text": "The figures are new Python simulations of the MATLAB algorithms. Random draws differ from the original runs."
      }
    ]
  },
  {
    "id": "random-sampling",
    "title": "Random number generation",
    "date": "2025-08",
    "area": "Simulation",
    "tags": [
      "MATLAB",
      "Sampling"
    ],
    "summary": "Comparing simulated draws with theoretical probability distributions.",
    "overview": "How many attempts does it take to get three successes if each attempt succeeds with probability 0.2?",
    "image": "assets/sampling-trials.png",
    "imageAlt": "Python reconstruction. Trial counts for 10,000 experiments and the negative binomial probability mass function.",
    "caption": "Python reconstruction. Trial counts for 10,000 experiments and the negative binomial probability mass function.",
    "gallery": [
      {
        "src": "assets/sampling-normal.png",
        "alt": "Python reconstruction. A histogram of 10,000 accepted draws and the standard normal density.",
        "caption": "Python reconstruction. A histogram of 10,000 accepted draws and the standard normal density."
      }
    ],
    "sections": [
      {
        "heading": "Three methods",
        "text": "I generated trial counts by simulating individual attempts, summing geometric waiting times and inverting the cumulative distribution. The expected number of attempts is 15."
      },
      {
        "heading": "Rejection sampling",
        "text": "I used a scaled Cauchy density as an envelope for the normal density and compared accepted samples with the target curve."
      },
      {
        "heading": "Figures",
        "text": "The figures are new Python simulations of the MATLAB algorithms. Random draws differ from the original runs."
      }
    ]
  }
];
  for (const entry of updates) {
    const old = PROJECTS.find(p => p.id === entry.id);
    if (!old) { PROJECTS.push({type:'Coursework', ...entry}); continue; }
    const extra = (old.gallery || []).filter(s => s.src !== entry.image && !entry.gallery.some(i => i.src === s.src));
    if (old.image && !['assets/linear.png','assets/visualisation.png',entry.image].includes(old.image)
        && ![...entry.gallery,...extra].some(s => s.src === old.image)) {
      extra.unshift({src:old.image,caption:old.caption,alt:old.imageAlt});
    }
    Object.assign(old,entry,{gallery:[...entry.gallery,...extra]});
  }
})();
