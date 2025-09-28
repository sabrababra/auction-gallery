import React from 'react';
import fav from '../../../assets/images/fi-rr-heart.png'
import redFav from '../../../assets/images/red-heart.png'

const Auction = ({ auction, handleActive, handleAddFavItem, favorites }) => {
    const { image, title, timeLeft, currentBidPrice } = auction
    return (
        <tbody className="bg-white divide-y divide-gray-100">
            <tr className="hover:bg-gray-50">
                <td className="px-6 py-4">
                    <div className="flex items-center gap-2">
                        <img
                            src={image}
                            alt=""
                            className="w-16 h-16 rounded-md object-cover"
                        />
                        <p className="text-[18px] text-[#0E2954]">
                            {title}
                        </p>
                    </div>
                </td>
                <td className="px-6 py-4 text-right text-[18px] text-[#0E2954]">
                    {currentBidPrice}
                </td>
                <td className="px-6 py-4 text-center text-[18px] text-[#0E2954]">
                    {timeLeft}
                </td>
                <td className='px-6 py-4 '>
                    <button
                        onClick={() => {
                            handleAddFavItem(auction)
                            handleActive()
                        }}
                        disabled={favorites.find(x => x.id === auction.id)?.id?true:false}
                    >
                        <img

                            className={`size-[20px]`}
                            src={favorites.find(x => x.id === auction.id)?.id ? redFav : fav}
                            alt="" />
                    </button>
                </td>
            </tr>
        </tbody>
    );
};

export default Auction;