export default function formatTimestamp(ts){
  if(!ts) return '';
  const d = ts.toDate ? ts.toDate() : new Date(ts);
  return d.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
}
