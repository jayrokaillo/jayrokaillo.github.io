import contato from './contato.json';

export const LIVRARIA = 'https://livraria.ekklesiaai.com';
export const VIDEO = { id: 'bHJx0YxjvaA', titulo: 'Milagres não testificam identidade cristã' };

export const noWhatsapp = (mensagem: string) => `https://wa.me/${contato.whatsapp}?text=${encodeURIComponent(mensagem)}`;
export const CONVITE = noWhatsapp('Olá, pastor Jayro. Quero convidá-lo para a nossa igreja.');
