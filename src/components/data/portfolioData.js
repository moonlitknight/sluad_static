/**
 * @SofiDev Esto es JSDOC, si consideras que puede ser complicado solo borralo, es un comentario, no afectará en nada
 * @typedef PortafolioData
 * @property {string} imgSrc Url de la imagen
 * @property {string} title Titulo de la tarjeta
 * @property {string[]} skills Array con tus habilidades ej: ['React', 'CSS', 'JavaScript']
 * @property {string} descripcion La descripcion de la tarjeta
 * @property {string} demoURL Url de una pagina de demostración
 * @property {string} repoURL Url del repositorio, ej: https://github.com/usuario/repo
 * @property {string} anim La animación que se ejecutará cuando se cargue la tarjeta, ej: fade-up, fade-right, fade-left, fade-down
 * @property {number} averageBrightness Cuanto brillo tendrá el color de fondo de la tarjeta, ej: 0.1
 */

/**
 * @SofiDev Esto es JSDOC, si consideras que puede ser complicado solo borralo, es un comentario, no afectará en nada
 * @type {PortafolioData[]}
 */
export const portafolioData = [
	{
		imgSrc: 'https://dt2sdf0db8zob.cloudfront.net/wp-content/uploads/2021/06/copy-of-the-6-best-restaurant-website-templates-1.png',
		title: 'Andorran Tax Compliance Made Simple',
		skills: ['React', 'StyledComponents'],
		descripcion:
			'Stay fully compliant with Andorran tax regulations. SLU.ad automatically generates tax reports and filings in accordance with local laws, ensuring accuracy and peace of mind. Never worry about penalties or missing deadlines again.',
		demoURL: '',
		repoURL: '',
		anim: 'fade-right',
	},
	{
		imgSrc: 'https://fiverr-res.cloudinary.com/images/q_auto,f_auto/gigs/299377097/original/7eb7dcebe244fcf5ad75d92b0969fc116946bd57/create-professional-amd-responsive-wordpress-website.jpg',
		title: 'Instant Access to Statutory Reports',
		skills: ['JavaScript', 'Bootstrap'],
		descripcion:
			'Generate all your statutory financial reports in the correct format, on-demand. From balance sheets to income statements, SLU.ad ensures your business meets the legal reporting requirements with ease.',
		demoURL: '',
		repoURL: '',
		anim: 'fade-up',
		averageBrightness: 0.1,
	},
	{
		imgSrc: 'https://i0.wp.com/themes.svn.wordpress.org/cafe-cafeteria/1.5.3/screenshot.png',
		title: 'AI-Driven Bookkeeping Assistance',
		skills: ['React', 'CSS'],
		descripcion:
			'SLU.ad comes with an integrated AI powered by ChatGPT, specifically trained on Andorran tax and company law. Get instant answers to complex accounting questions, personalized to your business situation and transactions.',
		demoURL: '',
		repoURL: '',
		anim: 'fade-left',
	},
	{
		imgSrc: 'https://www.corse.mx/cdn/shop/files/tienda_lenceria-lenceria-hot_sale-ofertas-mexico-lenceria_seyx-encaje-corse_mx-corse_lenceria_1200_x_560_px_13.png?v=1712270274&width=1500',
		title: 'Cost-Effective Solution',
		skills: ['React', 'CSS'],
		descripcion:
			'Cut down on expensive accounting fees with SLU.ad. Our online platform offers a comprehensive bookkeeping system at a fraction of the cost of traditional "wet" accountants, without compromising on quality or compliance.',
		demoURL: '',
		repoURL: '',
		anim: 'fade-left',
	},
	{
		imgSrc: 'https://i0.wp.com/themes.svn.wordpress.org/cafe-cafeteria/1.5.3/screenshot.png',
		title: 'Take Control ',
		skills: ['React', 'CSS'],
		descripcion:
			'SLU.ad empowers you to manage your company accounts with ease and confidence. No more relying on thirdparties or being locked in because it\'s too hard to move. With SLU.ad, you’re in full control of your financial records, enjoying the freedom to manage your accounts on your own terms.',
		demoURL: '',
		repoURL: '',
		anim: 'fade-left',
	},
	{
		imgSrc: 'https://dt2sdf0db8zob.cloudfront.net/wp-content/uploads/2021/06/copy-of-the-6-best-restaurant-website-templates-1.png',
		title: 'Effortless User Interface ',
		skills: ['React', 'StyledComponents'],
		descripcion:
			'Designed with simplicity in mind, SLU.ad’s intuitive interface makes bookkeeping a breeze. Whether you\'re a seasoned accountant or a small business owner, managing your accounts has never been easier. Your personal AIcountant is always on hand to provide support.',
		demoURL: '',
		repoURL: '',
		anim: 'fade-right',
	}
];

const skillIcons = {
	JavaScript: 'skill-icons:javascript',
	React: 'skill-icons:react-dark',
	Astro: 'skill-icons:astro',
	CSS: 'skill-icons:css',
	Sass: 'skill-icons:sass',
	StyledComponents: 'skill-icons:styledcomponents',
	Bootstrap: 'skill-icons:bootstrap',
	Tailwind: 'skill-icons:tailwindcss-dark',
};

/**
 * @description Se mapea el portafolioData para que tenga los iconos de las habilidades
 * 	Puedes ver Array.map en https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Array/map
 */
export const getPortafolioData = portafolioData.map((item) => {
	return {
		// Se coloca todo el contenido previo del item
		...item,
		// Se cambian las skills por los iconos correspondientes
		skills: item.skills.map((skill) => skillIcons[skill]),
	};
});
