import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import { api } from "../api/api"
import { getErrorMessage } from "../utils/getErrorMessage"

const MyBids = () => {
    const [bids, setBids] = useState([])
    const [isLoading, setIsLoading] = useState(true)
    const [error, setError] = useState(null)

    useEffect(() => {
        api.getMyBids()
            .then((data) => {
                setBids(Array.isArray(data) ? data : data.bids || [])
            })
            .catch((err) => setError(getErrorMessage(err)))
            .finally(() => setIsLoading(false))
    }, [])

    if (isLoading) return <div className="container">Загрузка...</div>
    if (error) return <div className="container alert alert-error active">{error}</div>

    const totalBids = bids.length
    const winningBids = bids.filter((bid) => {
        const highest = bid.item?.highestBid ?? bid.highestBid
        return bid.isWinning ?? (highest !== undefined && bid.amount >= highest)
    }).length
    const totalAmount = bids.reduce((sum, bid) => sum + Number(bid.amount || 0), 0)

    const formatBid = (bid) => {
        const item = bid.item || {}
        const itemId = item.id ?? bid.itemId
        const highestBid = item.highestBid ?? bid.highestBid
        return {
            itemId,
            title: item.title ?? bid.itemTitle ?? `Товар #${itemId}`,
            startPrice: item.price ?? bid.startingPrice,
            isWinning: bid.isWinning ?? (highestBid !== undefined && bid.amount >= highestBid),
        }
    }

    return (
        <div className="container">
            <div className="page-header">
                <h1>Мои ставки</h1>
                <p className="page-subtitle">История ваших ставок на товары</p>
            </div>

            <div className="bids-summary">
                <div className="summary-card">
                    <span className="summary-value">{totalBids}</span>
                    <span className="summary-label">Всего ставок</span>
                </div>
                <div className="summary-card winning">
                    <span className="summary-value">{winningBids}</span>
                    <span className="summary-label">Лидирующих ставок</span>
                </div>
                <div className="summary-card">
                    <span className="summary-value">{totalAmount.toLocaleString("ru-RU")} ₽</span>
                    <span className="summary-label">Общая сумма</span>
                </div>
            </div>

            {bids.length === 0 ? (
                <p>У вас пока нет ставок</p>
            ) : (
                <div className="bids-list">
                    {bids.map((bid) => (
                        <div
                            key={bid.id}
                            className={`bid-item ${formatBid(bid).isWinning ? "winning" : ""}`}
                        >
                            <div className="bid-item-content">
                                <div className="bid-item-header">
                                    <Link to={`/item/${formatBid(bid).itemId}`} className="bid-item-title">
                                        {formatBid(bid).title}
                                    </Link>
                                    {formatBid(bid).isWinning ? (
                                        <span className="winning-badge">🏆 Лидирую</span>
                                    ) : (
                                        <span className="outbid-badge">Отбита</span>
                                    )}
                                </div>
                                <div className="bid-item-meta">
                                    {bid.createdAt && (
                                        <span>⏰ {new Date(bid.createdAt).toLocaleString("ru-RU")}</span>
                                    )}
                                    {formatBid(bid).startPrice !== undefined && (
                                        <span>💰 Начальная: {formatBid(bid).startPrice}</span>
                                    )}
                                </div>
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    )
}

export default MyBids
