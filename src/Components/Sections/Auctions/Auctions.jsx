import React, { useEffect, useState } from 'react';
import Auction from '../Auction/Auction';
import Favourite from '../Favourite/Favourite';

const Auctions = () => {
    const [auctions, setAuctions] = useState([]);
    const [active,setActive]=useState(true);
    const [favorites,setFavorites]=useState([]);

    const handleActive=()=>{
        setActive(!active);
    }
 
    const handleAddFavItem=(data)=>{
        setFavorites([...favorites,data]);
    }


    const handelDelete=(id)=>{
        const updateAuction=favorites.filter(data=>data.id !== id);
        setFavorites(updateAuction)
    }



    useEffect(() => {
        fetch("data.json")
            .then(res => res.json())
            .then(data => setAuctions(data))
    }, [])
    return (
        <div className=''>
            <div className='w-11/12 mx-auto mt-10'>
                <h1 className='text-[30px] font-medium text-[#0E2954]'>Active Auctions</h1>
                <p className='text-[20px]'>Discover and bid on extraordinary items</p>

                <div className=' grid grid-cols-4 gap-10 mt-5'>
                    <div className='col-span-3' >
                        <div className="overflow-x-auto bg-white rounded-2xl shadow-md">
                            <table className="min-w-full divide-y divide-gray-200">
                                <thead className="bg-gray-50">
                                    <tr className='text-black text-[20px]'>
                                        <th className="px-6 py-3 text-left text-xs ">Items</th>
                                        <th className="px-6 py-3 text-right text-xs ">Current Bid</th>
                                        <th className="px-6 py-3 text-center text-xs ">Time Left</th>
                                        <th className="px-6 py-3 text-center text-xs ">Bid Now</th>
                                    </tr>
                                </thead>
                                {
                                    auctions.map(auction => <Auction
                                        key={auction.id}
                                        auction={auction}
                                        handleActive={handleActive}
                                        handleAddFavItem={handleAddFavItem}
                                        active={active}
                                        favorites={favorites}
                                    />)
                                }
                            </table>
                        </div>
                    </div>
                    <div className='col-span-1'><Favourite
                        favorites={favorites} 
                        handelDelete={handelDelete}           
                    /></div>
                </div>




            </div>
        </div>
    );
};

export default Auctions;