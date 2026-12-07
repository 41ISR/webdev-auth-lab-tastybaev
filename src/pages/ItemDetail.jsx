import { Link, useParams } from 'react-router-dom'
import Input from '../components/Input'
import Button from '../components/Button'
import { useEffect, useState } from 'react'
import { api } from '../api/api'
import { getErrorMessage } from '../utils/getErrorMessage'

const ItemDetail = () => {

    const {id} = useParams()
    const[item, setItem] = useState(null)
    const[bids, setBids] = useState([])
    const[isLoading, setIsLoading] = useState(true)
    const[error, setError] = useState(null)
    const[bidError, setBidError] = useState(null)

    useEffect(() =>{
        Promise.all([api.getItem(id), api.getItemBids(id)])
        .then(([itemData, bidsData]) => {
            setItem(itemData)
            setBids(bidsData)
        })
        .catch((err) => setError(getErrorMessage(err)))
        .finally(() =>setIsLoading(false))

    }, [id])

    if (isLoading) return <div className='container'>Загрузка...</div>
    if (error) return <div className='container alert alert-error'>{error}</div>
    if (!item) return null
    
    const handleBid = async (e) => {
        e.preventDefault()
        setBidError(null)


        const form = e.target
        const amount = Number(form.bidInput.value)

        try {
            await api.createBid({id, amount})
            form.reset()

            const [updatedItem, updatedBids] = await Promise.all([
                api.getItem(id),
                api.getItemBids(id),

            ])
            setItem(updatedItem)
            setBids(updatedBids)
        } catch (err) {
            setBidError(getErrorMessage(err))
        }
    }
     
    const sellerName = item.seller?.username || item.seller || "Пользователь"
    const minBid = item.highestBid ?? item.price

return (
        <div className="container">
            <Link to={'/'}>← Вернуться к списку товаров</Link>

            <div className="item-detail">
                <div className="item-header">
                    <div>
                        <img
                            src={item.imageUrl || `https://placehold.co{item.id}`}
                            alt={item.title}
                            className="item-image-large"
                        />
                    </div>

                    <div className="item-info">
                        <span className="item-status">{item.status === "closed" ? "Завершено" : "Активное"}</span>

                        <h1 className="item-title-large">{item.title}</h1>

                        <div className="item-seller-info">
                            <div className="seller-avatar">{sellerName.slice(0, 2).toUpperCase()}</div>
                            <div className="seller-details">
                                <div className="seller-name">
                                 {sellerName}
                                </div>
                                <div className="seller-date">                    
                                </div>
                            </div>
                        </div>

                        <div className="item-description-full">
                            {item.description}
                        </div>

                        <div className="price-section">
                            <div className="starting-price">Начальная цена:</div>
                            <div className="current-price">{item.price}</div>
                            <div className="highest-bid">
                                Текущая ставка: {" "}
                                {item.highestBid !== null
                                ? `${item.highestBid} ₽`
                                : "ставок нет"}
                            </div>
                                
                                {bidError && (
                                    <div className='alert alert-error active'>
                                        {bidError}
                                    </div>    
                                )}

                            <form className="bid-form" onSubmit={handleBid}>
                                <Input
                                    type="number"
                                    name="bidInput"
                                    className="bid-input"
                                    placeholder={`Введите вашу ставку(мин. ${minBid +1} ₽)`}
                                    min={0}
                                    step="100"
                                />
                                <Button type="submit" className="btn-bid">
                                    Сделать ставку
                                </Button>
                            </form>
                        </div>
                    </div>
                </div>

                <div className="bids-section">
                    <div className="bids-header">
                        <h2 className="bids-title">История ставок</h2>
                        <span className="bids-count">{bids.length}</span>
                    </div>

                    <div className="bids-list">
                        {bids.map((bid, index)=> {
                            const  bidderName =
                            bid.user?.username || bid.username || 'Пользователь'
                            const isHighest = index === 0 
                        

                   return (
                    <div className="container">
                        <div key={bid.id} className={`bid-item${isHighest ? "highset-bid-item" : ""} : "" `}>
                            <div className="bid-user">
                                <div className="bid-avatar">{bidderName.slice(0, 2).toUpperCase()}</div>
                                <div className="bid-details">
                                    <span className="bid-username">{bidderName}</span>
                                    <span className="bid-time">{bid.createdAt
                                        ? new Date(
                                            bid.createdAt
                                        ).toLocaleString("ru-RU")
                                    : ""}</span>
                                </div>
                                    {isHighest && (
                                    <span className="highest-badge">
                                    🏆 Лидирует
                                    </span>
                                    )}
                            </div>
                            <div className="bid-amount">{bid.amount}</div>
                        </div>
                  
                        <div className="bid-item">
                            <div className="bid-user">
                                <div className="bid-avatar">{bid.avatar}</div>
                                <div className="bid-details">
                                    <span className="bid-username">{bid.username}</span>
                                    <span className="bid-time">{bid.createdAt
                                        ? new Date(
                                            bid.createdAt
                                        ).toLocaleString("ru-RU")
                                    : ""}</span>
                                </div>
                            </div>
                            <div className="bid-amount">{bid.amount} ₽</div>
                        </div>

                        <div className="bid-item">
                            <div className="bid-user">
                                <div className="bid-avatar">{bid.avatar}</div>
                                <div className="bid-details">
                                    <span className="bid-username">{bid.username}</span>
                                    <span className="bid-time">{bid.createdAt
                                        ? new Date(
                                            bid.createdAt
                                        ).toLocaleString("ru-RU")
                                    : ""}</span>
                                </div>
                            </div>
                            <div className="bid-amount">{bid.amount} ₽</div>
                        </div>

                        <div className="bid-item">
                            <div className="bid-user">
                                <div className="bid-avatar">{bid.avatar}</div>
                                <div className="bid-details">
                                    <span className="bid-username">{bid.username}</span>
                                    <span className="bid-time">{bid.createdAt
                                        ? new Date(
                                            bid.createdAt
                                        ).toLocaleString("ru-RU")
                                    : ""}</span>
                                </div>
                            </div>
                            <div className="bid-amount">{bid.amount} ₽</div>
                        </div>

                        <div className="bid-item">
                            <div className="bid-user">
                                <div className="bid-avatar">{bid.avatar}</div>
                                <div className="bid-details">
                                    <span className="bid-username">{bid.username}</span>
                                    <span className="bid-time">{bid.createdAt
                                        ? new Date(
                                            bid.createdAt
                                        ).toLocaleString("ru-RU")
                                    : ""}</span>
                                </div>
                            </div>
                            <div className="bid-amount">{bid.amount} ₽</div>
                        </div>
                        </div>
                        )
                        })} 
                    </div>
                </div>
            </div>
        </div>
    )
}

export default ItemDetail
