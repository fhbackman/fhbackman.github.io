// Add or edit a project here. Use YYYY-MM for dates. "area" is used by the filter.
// "repository" is optional; add a public GitHub URL when the project is ready.
const PROJECTS = [
  {
    id: 'cold-store-simulation',
    title: 'Cold store simulation',
    repository: 'https://github.com/fhbackman/cold-store-simulation',
    date: '2026-12',
    area: 'Simulation',
    type: 'Team project',
    image: 'assets/cold-store.png',
    imageAlt: 'Actual results: thermostat control reduced readings outside the temperature target band compared with fixed cooling.',
    caption: 'Results from the team simulation at two noise levels.',
    tags: ['MATLAB', 'Monte Carlo', 'Statistics'],
    summary: 'Comparing fixed and thermostat-based cooling schedules using a stochastic temperature model.',
    overview: 'Can thermostat-based control keep more readings between −22 and −18 °C without running the cooler longer?',
    sections: [
      {heading: 'Method', text: 'Paired Monte Carlo simulation: a fixed two-hour on/off schedule versus a thermostat with switching thresholds of −19 °C and −21 °C. Both rules experienced identical random shocks in each simulated day. The final experiment used 2,500 paired days per noise level, following a 500-pair pilot.'},
      {heading: 'Results', text: 'At σ = 0.5, the share of readings outside the target range fell from 24.595% to 0.035%. At σ = 1.0, it fell from 52.400% to 5.891%. Cooler runtime was also about two percentage points lower in both simulated scenarios.'},
      {heading: 'Contribution', text: 'I ran the MATLAB Live Script and recorded the validation checks, temperature plots and results. The project was collaborative, with AI assistance for code, interpretation and presentation.'},
      {heading: 'Limitations', text: 'These are single-day simulation results under constant warming and cooling rates, not measured warehouse performance or evidence of long-term energy savings.'}
    ]
  },
  {
    id: 'value-at-risk',
    title: 'Value at Risk',
    date: '2026-11',
    area: 'Finance',
    type: 'Coursework',
    image: 'assets/var.png',
    imageAlt: 'Conceptual distribution with a highlighted lower tail representing risk.',
    caption: 'Conceptual illustration, not portfolio return data.',
    tags: ['Risk analysis', 'Statistics'],
    summary: 'Estimating potential portfolio losses under different confidence levels and time horizons.',
    overview: 'Academic exercises in Value at Risk, relating risk estimates to volatility, investment horizon and confidence levels.',
    sections: [
      {heading: 'Focus', text: 'Comparing 95% and 99% confidence levels and interpreting the resulting loss thresholds.'},
      {heading: 'Interpretation', text: 'VaR specifies a loss threshold under a model; it does not represent the maximum possible loss or the expected loss beyond that threshold.'}
    ]
  },
  {
    id: 'electrolux-dupont',
    title: 'Electrolux DuPont analysis',
    date: '2026-10',
    area: 'Finance',
    type: 'Coursework',
    image: 'assets/dupont.png',
    imageAlt: 'DuPont formula: ROE equals profit margin times asset turnover times equity multiplier.',
    caption: 'DuPont analytical framework.',
    tags: ['Financial analysis', 'DuPont'],
    summary: 'Analysing profitability, asset efficiency and financial leverage to understand changes in return on equity.',
    overview: 'Financial statement analysis coursework comparing Electrolux performance during the first half of 2025 and the first half of 2026.',
    sections: [
      {heading: 'Method', text: 'The DuPont framework breaks return on equity into profit margin, asset turnover and the equity multiplier.'},
      {heading: 'Focus', text: 'Interpreting the drivers of profitability and understanding the impact of negative earnings and changes in equity.'}
    ]
  },
  {
    id: 'data-visualisation',
    title: 'Data visualisation',
    date: '2026-03',
    area: 'Data analysis',
    type: 'Coursework',
    image: 'assets/visualisation.png',
    imageAlt: 'Conceptual comparison of data visualisation formats.',
    caption: 'Conceptual illustration, not coursework results.',
    tags: ['Data visualisation', 'Analytics'],
    summary: 'Coursework in selecting and creating clear visualisations for analytical communication.',
    overview: 'Completed a 7.5 ECTS data visualisation course at Umeå University with VG (pass with distinction).',
    sections: [
      {heading: 'Focus', text: 'Selecting visual forms suited to comparisons and patterns, and communicating analytical findings in a clear, accessible way.'}
    ]
  },
  {
    id: 'linear-programming',
    title: 'Linear programming',
    date: '2025-11',
    area: 'Optimisation',
    type: 'Coursework',
    image: 'assets/linear.png',
    imageAlt: 'Conceptual feasible region with linear constraints and optimal point.',
    caption: 'Conceptual representation of a linear optimisation problem.',
    tags: ['Linear programming', 'Modelling'],
    summary: 'Modelling resource allocation using objective functions, constraints and feasible solutions.',
    overview: 'University laboratory work in operations research and mathematical optimisation.',
    sections: [
      {heading: 'Focus', text: 'Transforming resource allocation problems into decision variables, objectives and constraints, and interpreting feasible and optimal solutions.'},
      {heading: 'Scope', text: 'The laboratory component was completed; this entry is a coursework summary, not a claim that the full course was completed.'}
    ]
  }
];
