export const TEAM_DETAILS: Record<string, { name: string; color: string }> = {
  RCB: { name: 'Royal Challengers Bengaluru', color: 'bg-red-600' },
  SRH: { name: 'Sunrisers Hyderabad', color: 'bg-orange-500' },
  MI: { name: 'Mumbai Indians', color: 'bg-blue-600' },
  KKR: { name: 'Kolkata Knight Riders', color: 'bg-purple-700' },
  RR: { name: 'Rajasthan Royals', color: 'bg-pink-500' },
  CSK: { name: 'Chennai Super Kings', color: 'bg-yellow-500' },
  PBKS: { name: 'Punjab Kings', color: 'bg-red-500' },
  GT: { name: 'Gujarat Titans', color: 'bg-teal-500' },
  LSG: { name: 'Lucknow Super Giants', color: 'bg-cyan-600' },
  DC: { name: 'Delhi Capitals', color: 'bg-blue-500' },
};

export const RAW_MATCHES = [
  {"match_id":1,"teamA":"RCB","teamB":"SRH","date":"2026-03-28","time":"19:30"},
  {"match_id":2,"teamA":"MI","teamB":"KKR","date":"2026-03-29","time":"19:30"},
  {"match_id":3,"teamA":"RR","teamB":"CSK","date":"2026-03-30","time":"19:30"},
  {"match_id":4,"teamA":"PBKS","teamB":"GT","date":"2026-03-31","time":"19:30"},
  {"match_id":5,"teamA":"LSG","teamB":"DC","date":"2026-04-01","time":"19:30"},
  {"match_id":6,"teamA":"KKR","teamB":"SRH","date":"2026-04-02","time":"19:30"},
  {"match_id":7,"teamA":"CSK","teamB":"PBKS","date":"2026-04-03","time":"19:30"},
  {"match_id":8,"teamA":"DC","teamB":"MI","date":"2026-04-04","time":"15:30"},
  {"match_id":9,"teamA":"GT","teamB":"RR","date":"2026-04-04","time":"19:30"},
  {"match_id":10,"teamA":"SRH","teamB":"LSG","date":"2026-04-05","time":"15:30"},
  {"match_id":11,"teamA":"RCB","teamB":"CSK","date":"2026-04-05","time":"19:30"},
  {"match_id":12,"teamA":"KKR","teamB":"PBKS","date":"2026-04-06","time":"19:30"},
  {"match_id":13,"teamA":"RR","teamB":"MI","date":"2026-04-07","time":"19:30"},
  {"match_id":14,"teamA":"DC","teamB":"GT","date":"2026-04-08","time":"19:30"},
  {"match_id":15,"teamA":"KKR","teamB":"LSG","date":"2026-04-09","time":"19:30"},
  {"match_id":16,"teamA":"RR","teamB":"RCB","date":"2026-04-10","time":"19:30"},
  {"match_id":17,"teamA":"PBKS","teamB":"SRH","date":"2026-04-11","time":"15:30"},
  {"match_id":18,"teamA":"CSK","teamB":"DC","date":"2026-04-11","time":"19:30"},
  {"match_id":19,"teamA":"LSG","teamB":"GT","date":"2026-04-12","time":"15:30"},
  {"match_id":20,"teamA":"MI","teamB":"RCB","date":"2026-04-12","time":"19:30"},
  {"match_id":21,"teamA":"SRH","teamB":"RR","date":"2026-04-13","time":"19:30"},
  {"match_id":22,"teamA":"CSK","teamB":"KKR","date":"2026-04-14","time":"19:30"},
  {"match_id":23,"teamA":"RCB","teamB":"LSG","date":"2026-04-15","time":"19:30"},
  {"match_id":24,"teamA":"MI","teamB":"PBKS","date":"2026-04-16","time":"19:30"},
  {"match_id":25,"teamA":"GT","teamB":"KKR","date":"2026-04-17","time":"19:30"},
  {"match_id":26,"teamA":"RCB","teamB":"DC","date":"2026-04-18","time":"15:30"},
  {"match_id":27,"teamA":"SRH","teamB":"CSK","date":"2026-04-18","time":"19:30"},
  {"match_id":28,"teamA":"KKR","teamB":"RR","date":"2026-04-19","time":"15:30"},
  {"match_id":29,"teamA":"PBKS","teamB":"LSG","date":"2026-04-19","time":"19:30"},
  {"match_id":30,"teamA":"GT","teamB":"MI","date":"2026-04-20","time":"19:30"},
  {"match_id":31,"teamA":"SRH","teamB":"DC","date":"2026-04-21","time":"19:30"},
  {"match_id":32,"teamA":"LSG","teamB":"RR","date":"2026-04-22","time":"19:30"},
  {"match_id":33,"teamA":"MI","teamB":"CSK","date":"2026-04-23","time":"19:30"},
  {"match_id":34,"teamA":"RCB","teamB":"GT","date":"2026-04-24","time":"19:30"},
  {"match_id":35,"teamA":"DC","teamB":"PBKS","date":"2026-04-25","time":"15:30"},
  {"match_id":36,"teamA":"RR","teamB":"SRH","date":"2026-04-25","time":"19:30"},
  {"match_id":37,"teamA":"GT","teamB":"CSK","date":"2026-04-26","time":"15:30"},
  {"match_id":38,"teamA":"LSG","teamB":"KKR","date":"2026-04-26","time":"19:30"},
  {"match_id":39,"teamA":"DC","teamB":"RCB","date":"2026-04-27","time":"19:30"},
  {"match_id":40,"teamA":"PBKS","teamB":"RR","date":"2026-04-28","time":"19:30"},
  {"match_id":41,"teamA":"MI","teamB":"SRH","date":"2026-04-29","time":"19:30"},
  {"match_id":42,"teamA":"GT","teamB":"RCB","date":"2026-04-30","time":"19:30"},
  {"match_id":43,"teamA":"RR","teamB":"DC","date":"2026-05-01","time":"19:30"},
  {"match_id":44,"teamA":"CSK","teamB":"MI","date":"2026-05-02","time":"19:30"},
  {"match_id":45,"teamA":"SRH","teamB":"KKR","date":"2026-05-03","time":"15:30"},
  {"match_id":46,"teamA":"GT","teamB":"PBKS","date":"2026-05-03","time":"19:30"},
  {"match_id":47,"teamA":"MI","teamB":"LSG","date":"2026-05-04","time":"19:30"},
  {"match_id":48,"teamA":"DC","teamB":"CSK","date":"2026-05-05","time":"19:30"},
  {"match_id":49,"teamA":"SRH","teamB":"PBKS","date":"2026-05-06","time":"19:30"},
  {"match_id":50,"teamA":"LSG","teamB":"RCB","date":"2026-05-07","time":"19:30"},
  {"match_id":51,"teamA":"DC","teamB":"KKR","date":"2026-05-08","time":"19:30"},
  {"match_id":52,"teamA":"RR","teamB":"GT","date":"2026-05-09","time":"19:30"},
  {"match_id":53,"teamA":"CSK","teamB":"LSG","date":"2026-05-10","time":"15:30"},
  {"match_id":54,"teamA":"RCB","teamB":"MI","date":"2026-05-10","time":"19:30"},
  {"match_id":55,"teamA":"PBKS","teamB":"DC","date":"2026-05-11","time":"19:30"},
  {"match_id":56,"teamA":"GT","teamB":"SRH","date":"2026-05-12","time":"19:30"},
  {"match_id":57,"teamA":"RCB","teamB":"KKR","date":"2026-05-13","time":"19:30"},
  {"match_id":58,"teamA":"PBKS","teamB":"MI","date":"2026-05-14","time":"19:30"},
  {"match_id":59,"teamA":"LSG","teamB":"CSK","date":"2026-05-15","time":"19:30"},
  {"match_id":60,"teamA":"KKR","teamB":"GT","date":"2026-05-16","time":"19:30"},
  {"match_id":61,"teamA":"PBKS","teamB":"RCB","date":"2026-05-17","time":"15:30"},
  {"match_id":62,"teamA":"DC","teamB":"RR","date":"2026-05-17","time":"19:30"},
  {"match_id":63,"teamA":"CSK","teamB":"SRH","date":"2026-05-18","time":"19:30"},
  {"match_id":64,"teamA":"RR","teamB":"LSG","date":"2026-05-19","time":"19:30"},
  {"match_id":65,"teamA":"KKR","teamB":"MI","date":"2026-05-20","time":"19:30"},
  {"match_id":66,"teamA":"CSK","teamB":"GT","date":"2026-05-21","time":"19:30"},
  {"match_id":67,"teamA":"SRH","teamB":"RCB","date":"2026-05-22","time":"19:30"},
  {"match_id":68,"teamA":"LSG","teamB":"PBKS","date":"2026-05-23","time":"19:30"},
  {"match_id":69,"teamA":"MI","teamB":"RR","date":"2026-05-24","time":"15:30"},
  {"match_id":70,"teamA":"KKR","teamB":"DC","date":"2026-05-24","time":"19:30"}
];

export function getProcessedMatches() {
  const now = new Date('2026-03-29T09:46:27Z'); // Current UTC time
  
  return RAW_MATCHES.map(match => {
    // Parse match date and time (assuming IST +05:30)
    const matchDateTimeStr = `${match.date}T${match.time}:00+05:30`;
    const matchDate = new Date(matchDateTimeStr);
    
    let status: 'upcoming' | 'live' | 'completed' = 'upcoming';
    
    // Simple logic for status:
    // If match date is in the past by more than 4 hours -> completed
    // If match date is in the past by less than 4 hours -> live
    // If match date is in the future -> upcoming
    const diffHours = (now.getTime() - matchDate.getTime()) / (1000 * 60 * 60);
    
    if (diffHours > 4) {
      status = 'completed';
    } else if (diffHours >= 0 && diffHours <= 4) {
      status = 'live';
    } else {
      status = 'upcoming';
    }

    // Format display time
    const displayDate = new Intl.DateTimeFormat('en-IN', {
      month: 'short',
      day: 'numeric',
    }).format(matchDate);
    
    const displayTime = new Intl.DateTimeFormat('en-IN', {
      hour: 'numeric',
      minute: 'numeric',
      hour12: true,
    }).format(matchDate);

    return {
      id: `m${match.match_id}`,
      series: 'TATA IPL 2026',
      teamA: { 
        name: TEAM_DETAILS[match.teamA]?.name || match.teamA, 
        short: match.teamA, 
        color: TEAM_DETAILS[match.teamA]?.color || 'bg-gray-500' 
      },
      teamB: { 
        name: TEAM_DETAILS[match.teamB]?.name || match.teamB, 
        short: match.teamB, 
        color: TEAM_DETAILS[match.teamB]?.color || 'bg-gray-500' 
      },
      time: `${displayDate}, ${displayTime}`,
      prizePool: '₹50 Crores',
      status,
    };
  });
}
