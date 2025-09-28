import footerImg from '../../../assets/images/AuctionGallery.png'
const Footer = () => {
    return (
        <footer className="footer footer-horizontal footer-center bg-white  p-10 mt-20 ">
            <aside className='space-y-3'>
                <img src={footerImg} alt="" />
                <ul className="text-[18px] flex items-center justify-center gap-5 text-center ">
                    <li>Bid.</li>
                    <li>Win.</li>
                    <li>Own.</li>
                </ul>
                <ul className="text-[16px] flex items-center justify-center gap-5 text-center ">
                    <li>Home</li>
                    <li>Auctions</li>
                    <li>Categories</li>
                    <li>Ho to works</li>
                </ul>
                <p className='text-[16px]'>
                    © 2025 <span>AuctionHub</span>. All rights reserved.

                </p>
            </aside>
        </footer>
    );
};

export default Footer;