import React from 'react';
import bannerImg from '../../../assets/images/Banner-min.jpg'

const Banner = () => {
    return (
        <div>
            <div
                className="hero min-h-screen"
                style={{
                    backgroundImage:
                        `url(${bannerImg})`,
                }}
            >
                
                <div className=" text-white w-11/12 mx-auto  ">
                    <div>
                        <h1 className="mb-5 text-[48px] font-semibold w-6/12">Bid on Unique Items from Around the World</h1>
                        <p className="mb-5 w-6/12 text-[20px]">
                            Discover rare collectibles, luxury goods, and vintage treasures in our curated auctions
                        </p>
                        <button className="btn bg-white rounded-[35px]">Explore Auction</button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Banner;