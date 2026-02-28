import bannerImg from '../assets/banner.png';
import brandLogoOne from '../assets/brand-logo-1.svg';
import brandLogoTwo from '../assets/brand-logo-2.svg';
import brandLogoThree from '../assets/brand-logo-3.svg';
import brandLogoFour from '../assets/brand-logo-4.svg';
import brandLogoFive from '../assets/brand-logo-5.svg';
import chooseUsIconOne from '../assets/chooseus-icon-1.svg'
import chooseUsIconTwo from '../assets/chooseus-icon-2.svg'
import chooseUsIconThree from '../assets/chooseus-icon-3.svg'
import iconOne from '../assets/icon-bitcoin-circle.svg';
import iconTwo from '../assets/icon-bitcoin.svg';
import iconThree from '../assets/icon-dogecoin.svg';
import iconFour from '../assets/icon-ethereum.svg';
import iconFive from '../assets/icon-litecoin.svg';
import iconSix from '../assets/icon-solana.svg';
import imageOne from '../assets/img-portfolio.png';
import imageTwo from '../assets/img-timeline.png';
import imageThree from '../assets/img-upgrade.png';
import imageFour from '../assets/img-work-with-us.png';
import portfolioIconOne from '../assets/portfolio-icon-1.svg';
import portfolioIconTwo from '../assets/portfolio-icon-2.svg';
import portfolioIconThree from '../assets/portfolio-icon-3.svg';




import logo from '../assets/logo.svg'


export const truestedBrands = [
    brandLogoOne,
    brandLogoTwo,
    brandLogoThree,
    brandLogoFour,
    brandLogoFive,
    brandLogoTwo,
    brandLogoThree,
    brandLogoFour,
]
export const cryptoCoins = [
    {
        imgUrl: iconOne,
        coinName: 'Polkadot',
        currency: 'BTC/USD',
        price: '$1.26'
    },
    {
        imgUrl: iconTwo,
        coinName: 'Bitcoin',
        currency: 'BTC/USD',
        price: '$63668'
    },
    {
        imgUrl: iconThree,
        coinName: 'Dogecoin',
        currency: 'DOGE/USD',
        price: '$0.09215'
    },
    {
        imgUrl: iconFour,
        coinName: 'Ethereum',
        currency: 'ETH/USD',
        price: '$1533.61'
    },
    {
        imgUrl: iconFive,
        coinName: 'Litecoin',
        currency: 'LTC/USD',
        price: '$51.61'
    },
    {
        imgUrl: iconSix,
        coinName: 'Solana',
        currency: 'SOL/USD',
        price: '$77.06'
    },
]

export const chooseUse = [
    {
        imgUrl: chooseUsIconOne,
        heading: 'Designed for crypto trading platforms'
    },
    {
        imgUrl: chooseUsIconTwo,
        heading: 'Kickstart your crypto website today'
    },
    {
        imgUrl: chooseUsIconThree,
        heading: 'Launch your blockchain platform today'
    },

]

const assets = {
    imageOne,
    imageTwo,
    imageThree,
    imageFour,
    bannerImg,
    logo
}
export const portfolio = [
    {
        icon: portfolioIconOne,
        heading: 'Manage your portfolio'
    },
    {
        icon: portfolioIconTwo,
        heading: 'Vault protection'
    },
    {
        icon: portfolioIconThree,
        heading: 'Mobile apps'
    }
]

export const counterValue = [
    {
        value: '6M+',
        paragraph: 'Active users'
    },
    {
        value: '24/7',
        paragraph: 'Users support'
    },
    {
        value: '160+',
        paragraph: 'Countries'
    },
    {
        value: '$22B+',
        paragraph: 'Trade volume'
    }
]
export const policyPara = [
    '100% Secure',
    'Free figma file',
    'A fraction of the cost',
    'Powerful in performance',
    'More durable',
    'Designed for crypto',
    'Easier to use',
    '100% free framer template'
]
export default assets