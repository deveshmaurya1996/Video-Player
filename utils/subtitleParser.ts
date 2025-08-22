// utils/subtitleParser.ts
interface SubtitleEvent {
  start: number;
  end: number;
  text: string;
}

export function parseSubtitles(
  content: string, 
  format: 'srt' | 'vtt' | 'ass'
): SubtitleEvent[] {
  switch (format) {
    case 'srt':
      return parseSRT(content);
    case 'vtt':
      return parseVTT(content);
    case 'ass':
      return parseASS(content);
    default:
      return [];
  }
}

function parseSRT(content: string): SubtitleEvent[] {
  const events: SubtitleEvent[] = [];
  const blocks = content.trim().split(/\n\s*\n/);
  
  for (const block of blocks) {
    const lines = block.split('\n');
    if (lines.length < 3) continue;
    
    const timeLine = lines[1];
    const timeMatch = timeLine.match(/(\d{2}:\d{2}:\d{2},\d{3}) --> (\d{2}:\d{2}:\d{2},\d{3})/);
    
    if (!timeMatch) continue;
    
    const start = timeToMs(timeMatch[1].replace(',', '.'));
    const end = timeToMs(timeMatch[2].replace(',', '.'));
    const text = lines.slice(2).join('\n');
    
    events.push({ start, end, text });
  }
  
  return events;
}

function parseVTT(content: string): SubtitleEvent[] {
  // Remove VTT header
  const lines = content.split('\n');
  const startIndex = lines.findIndex(line => line.includes('-->'));
  
  if (startIndex === -1) return [];
  
  // Process similar to SRT
  const vttContent = lines.slice(startIndex).join('\n');
  return parseSRT(vttContent.replace(/\./g, ','));
}

function parseASS(content: string): SubtitleEvent[] {
  const events: SubtitleEvent[] = [];
  const lines = content.split('\n');
  
  for (const line of lines) {
    if (!line.startsWith('Dialogue:')) continue;
    
    const parts = line.split(',');
    if (parts.length < 10) continue;
    
    const start = timeToMs(parts[1]);
    const end = timeToMs(parts[2]);
    const text = parts.slice(9).join(',').replace(/\\N/g, '\n').replace(/\{[^}]*\}/g, '');
    
    events.push({ start, end, text });
  }
  
  return events;
}

function timeToMs(time: string): number {
  const parts = time.split(':');
  const seconds = parseFloat(parts[2] || '0');
  const minutes = parseInt(parts[1] || '0', 10);
  const hours = parseInt(parts[0] || '0', 10);
  
  return (hours * 3600 + minutes * 60 + seconds) * 1000;
}