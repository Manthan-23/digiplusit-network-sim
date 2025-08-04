import { links } from './topology.js';

export function simulatePacketFlow(trafficRatesAtTime) {
  const linkUsage = {};

  links.forEach(link => {
    const generated = trafficRatesAtTime[link.from] || 0;

    // Equal distribution over outgoing links
    const outgoingLinks = links.filter(l => l.from === link.from).length;
    const perLinkTraffic = outgoingLinks ? generated / outgoingLinks : 0;

    const linkId = `${link.from}-${link.to}`;
    linkUsage[linkId] = {
      usage: perLinkTraffic,
      capacity: link.capacity,
      status: perLinkTraffic > link.capacity ? 'overload' : 'normal'
    };
  });

  return linkUsage;
}
