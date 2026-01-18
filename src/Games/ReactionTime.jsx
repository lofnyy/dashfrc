import { useState, useRef } from 'react'
import { ArrowLeft, Zap, RotateCcw, Play } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'

export default function ReactionTime({ onBack }) {
    const { t } = useLanguage()
    const [gameState, setGameState] = useState('waiting') // waiting, ready, now, result, early
    const [startTime, setStartTime] = useState(0)
    const [reactionTime, setReactionTime] = useState(0)
    const timeoutRef = useRef(null)

    const startGame = () => {
        setGameState('ready')
        const randomDelay = Math.floor(Math.random() * 2000) + 1000 // 1-3 seconds

        timeoutRef.current = setTimeout(() => {
            setGameState('now')
            setStartTime(Date.now())
        }, randomDelay)
    }

    const handleClick = () => {
        if (gameState === 'waiting' || gameState === 'result') return

        if (gameState === 'ready') {
            clearTimeout(timeoutRef.current)
            setGameState('early')
            return
        }

        if (gameState === 'now') {
            const endTime = Date.now()
            setReactionTime(endTime - startTime)
            setGameState('result')
        }
    }

    const resetGame = () => {
        setGameState('waiting')
        setReactionTime(0)
    }

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            {/* Header */}
            <div className="bg-white shadow-sm p-4 flex items-center justify-between z-10">
                <button
                    onClick={onBack}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors flex items-center text-gray-600"
                >
                    <ArrowLeft className="w-5 h-5 mr-2" />
                    <span>{t('games.backToGames')}</span>
                </button>
                <div className="font-bold text-lg text-blue-600">{t('games.reactionTime')}</div>
                <div className="w-24"></div>
            </div>

            {/* Game Area */}
            <div
                className={`flex-1 flex flex-col items-center justify-center cursor-pointer transition-colors duration-200 select-none
          ${gameState === 'waiting' ? 'bg-gray-100' : ''}
          ${gameState === 'ready' ? 'bg-red-500' : ''}
          ${gameState === 'now' ? 'bg-green-500' : ''}
          ${gameState === 'early' ? 'bg-blue-500' : ''}
          ${gameState === 'result' ? 'bg-blue-500' : ''}
        `}
                onMouseDown={handleClick}
            >
                {gameState === 'waiting' && (
                    <div className="text-center">
                        <div className="w-24 h-24 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-6">
                            <Zap className="w-12 h-12 text-blue-600" />
                        </div>
                        <h2 className="text-3xl font-bold text-gray-900 mb-4">{t('games.reactionTime')}</h2>
                        <p className="text-xl text-gray-600 mb-8">{t('games.waitForGreen')}</p>
                        <button
                            onClick={(e) => {
                                e.stopPropagation()
                                startGame()
                            }}
                            className="inline-flex items-center px-8 py-4 bg-blue-600 hover:bg-blue-700 text-white rounded-xl font-bold transition-colors shadow-lg hover:shadow-xl text-lg"
                        >
                            <Play className="w-6 h-6 mr-2" />
                            {t('games.start')}
                        </button>
                    </div>
                )}

                {gameState === 'ready' && (
                    <div className="text-center text-white">
                        <h2 className="text-5xl font-bold mb-4">{t('games.wait')}</h2>
                        <p className="text-xl opacity-90">{t('games.clickWhenGreen')}</p>
                    </div>
                )}

                {gameState === 'now' && (
                    <div className="text-center text-white">
                        <h2 className="text-6xl font-bold mb-4">{t('games.clickNow')}</h2>
                    </div>
                )}

                {gameState === 'early' && (
                    <div className="text-center text-white">
                        <h2 className="text-4xl font-bold mb-4">{t('games.tooEarly')}</h2>
                        <p className="text-xl opacity-90 mb-8">{t('games.clickedEarly')}</p>
                        <button
                            onClick={(e) => {
                                e.stopPropagation()
                                startGame()
                            }}
                            className="inline-flex items-center px-6 py-3 bg-white text-blue-600 rounded-xl font-bold transition-colors shadow-lg hover:bg-gray-100"
                        >
                            <RotateCcw className="w-5 h-5 mr-2" />
                            {t('games.tryAgain')}
                        </button>
                    </div>
                )}

                {gameState === 'result' && (
                    <div className="text-center text-white">
                        <div className="mb-2 text-blue-200 font-medium uppercase tracking-wider">{t('games.reactionTimeLabel')}</div>
                        <h2 className="text-7xl font-bold mb-8">{reactionTime} ms</h2>
                        <button
                            onClick={(e) => {
                                e.stopPropagation()
                                startGame()
                            }}
                            className="inline-flex items-center px-8 py-4 bg-white text-blue-600 rounded-xl font-bold transition-colors shadow-lg hover:bg-gray-100 text-lg"
                        >
                            <RotateCcw className="w-6 h-6 mr-2" />
                            {t('games.playAgain')}
                        </button>
                    </div>
                )}
            </div>
        </div>
    )
}
