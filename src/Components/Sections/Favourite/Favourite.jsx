import React from 'react';
import header from '../../../assets/images/Group 3466095.png'
import cross from '../../../assets/images/Vector.png'

const Favourite = ({ favorites, handelDelete}) => {

    const totalAmount=()=>{
        let total=0;
       for(const item of favorites){
        let price=Number(item.currentBidPrice.replace('$','').replaceAll(',',''));
        total=total+price
       }

       return total || 0

    }
    

    return (
        <div className='bg-white rounded-[24px]'>

            <img className='w-11/12 mx-auto pt-2 px-10' src={header} alt="" />
            <hr className='text-[#DCE5F3] w-full mt-5' />
            {
                favorites.length === 0 ?
                    <div className='px-10 py-5 space-y-2 text-center'>
                        <h1 className='text-[20px] font-medium'>No Favorites yet</h1>
                        <p className='text-[13px]'>
                            Click the heart icon on any item to add it to your favorites
                        </p>
                        <hr className='text-[#DCE5F3] w-full mt-5' />
                    </div>
                    :
                    <div>
                        {
                            favorites.map(favorite =>
                                <div
                                    key={favorite.id}
                                    className='px-3 py-5 w-full flex gap-3 border-b-1 border-[#DCE5F3]'>
                                    <img
                                        className='w-15 h-15'
                                        src={favorite.image}
                                        alt="" />
                                    <div className='text-[12px] text-[#0E2954] space-y-1'>
                                        <div className='flex  items-center justify-between gap-4'>
                                            <p>{favorite.title}</p>
                                            <img 
                                            className='w-3 h-3'
                                            src={cross} alt="" 
                                            onClick={()=>handelDelete(favorite.id)}
                                            />
                                        </div>
                                        <div className='flex items-center gap-10'>
                                            <p>{favorite.currentBidPrice}</p>
                                            <p>Bids: {favorite.bidsCount}</p>
                                        </div>
                                    </div>
                                    
                                </div>
                            )

                        }

                    </div>


            }


            
            <div className='flex items-center justify-between px-10 py-5 text-[14px]'>
                <p>Total bids Amount</p>
                <p className='font-medium'>${totalAmount()}</p>
            </div>

        </div>
    );
};

export default Favourite;