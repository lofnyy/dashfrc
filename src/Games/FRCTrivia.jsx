import { useState } from 'react'
import { ArrowLeft, CheckCircle, XCircle, Trophy, RefreshCw } from 'lucide-react'
import { useLanguage } from '../i18n/LanguageContext'

const QUESTIONS = [
    {
        id: 1,
        question: "FRC'nin açılımı nedir?",
        options: [
            "First Robotics Competition",
            "Future Robot Challenge",
            "Fun Robot Contest",
            "Federal Robotics Commission"
        ],
        correctAnswer: 0
    },
    {
        id: 2,
        question: "İlk FRC yarışması hangi yılda düzenlendi?",
        options: [
            "1989",
            "1992",
            "1995",
            "1998"
        ],
        correctAnswer: 1
    },
    {
        id: 3,
        question: "Otonom periyotta robotlar nasıl kontrol edilir?",
        options: [
            "Sürücüler tarafından",
            "Uzaktan kumanda ile",
            "Önceden yazılmış kod ile",
            "Hakemler tarafından"
        ],
        correctAnswer: 2
    },
    {
        id: 4,
        question: "Bir FRC ittifakında kaç takım bulunur?",
        options: [
            "2",
            "3",
            "4",
            "5"
        ],
        correctAnswer: 1
    }
]

export default function FRCTrivia({ onBack }) {
    const { t } = useLanguage()
    const [currentQuestion, setCurrentQuestion] = useState(0)
    const [score, setScore] = useState(0)
    const [showScore, setShowScore] = useState(false)
    const [selectedOption, setSelectedOption] = useState(null)
    const [isAnswered, setIsAnswered] = useState(false)

    const handleAnswerClick = (optionIndex) => {
        if (isAnswered) return

        setSelectedOption(optionIndex)
        setIsAnswered(true)

        if (optionIndex === QUESTIONS[currentQuestion].correctAnswer) {
            setScore(score + 1)
        }

        // Auto advance after delay
        setTimeout(() => {
            const nextQuestion = currentQuestion + 1
            if (nextQuestion < QUESTIONS.length) {
                setCurrentQuestion(nextQuestion)
                setSelectedOption(null)
                setIsAnswered(false)
            } else {
                setShowScore(true)
            }
        }, 1500)
    }

    const resetGame = () => {
        setCurrentQuestion(0)
        setScore(0)
        setShowScore(false)
        setSelectedOption(null)
        setIsAnswered(false)
    }

    return (
        <div className="min-h-screen bg-gray-50 flex flex-col">
            {/* Header */}
            <div className="bg-white shadow-sm p-4 flex items-center justify-between">
                <button
                    onClick={onBack}
                    className="p-2 hover:bg-gray-100 rounded-lg transition-colors flex items-center text-gray-600"
                >
                    <ArrowLeft className="w-5 h-5 mr-2" />
                    <span>{t('games.backToGames')}</span>
                </button>
                <div className="font-bold text-lg text-purple-600">{t('games.frcTrivia')}</div>
                <div className="w-24"></div> {/* Spacer for centering */}
            </div>

            {/* Game Content */}
            <div className="flex-1 flex items-center justify-center p-4">
                <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl overflow-hidden">
                    {showScore ? (
                        <div className="p-12 text-center">
                            <div className="w-24 h-24 bg-yellow-100 rounded-full flex items-center justify-center mx-auto mb-6">
                                <Trophy className="w-12 h-12 text-yellow-500" />
                            </div>
                            <h2 className="text-3xl font-bold text-gray-900 mb-4">{t('games.gameOver')}</h2>
                            <p className="text-xl text-gray-600 mb-8">
                                {t('games.yourScore')}: <span className="font-bold text-purple-600">{score}</span> / {QUESTIONS.length}
                            </p>
                            <button
                                onClick={resetGame}
                                className="inline-flex items-center px-6 py-3 bg-purple-600 hover:bg-purple-700 text-white rounded-xl font-bold transition-colors shadow-lg hover:shadow-xl"
                            >
                                <RefreshCw className="w-5 h-5 mr-2" />
                                {t('games.playAgain')}
                            </button>
                        </div>
                    ) : (
                        <>
                            {/* Progress Bar */}
                            <div className="h-2 bg-gray-100 w-full">
                                <div
                                    className="h-full bg-purple-500 transition-all duration-500"
                                    style={{ width: `${((currentQuestion + 1) / QUESTIONS.length) * 100}%` }}
                                />
                            </div>

                            <div className="p-8">
                                <div className="flex justify-between items-center mb-6 text-sm font-medium text-gray-500">
                                    <span>{t('games.question')} {currentQuestion + 1}/{QUESTIONS.length}</span>
                                    <span>{t('games.score')}: {score}</span>
                                </div>

                                <h2 className="text-xl font-bold text-gray-900 mb-8 leading-relaxed">
                                    {QUESTIONS[currentQuestion].question}
                                </h2>

                                <div className="space-y-3">
                                    {QUESTIONS[currentQuestion].options.map((option, index) => {
                                        const isSelected = selectedOption === index
                                        const isCorrect = index === QUESTIONS[currentQuestion].correctAnswer

                                        let buttonClass = "w-full p-4 text-left rounded-xl border-2 transition-all font-medium flex items-center justify-between group "

                                        if (isAnswered) {
                                            if (isCorrect) {
                                                buttonClass += "bg-green-50 border-green-500 text-green-700"
                                            } else if (isSelected) {
                                                buttonClass += "bg-red-50 border-red-500 text-red-700"
                                            } else {
                                                buttonClass += "bg-gray-50 border-gray-200 text-gray-400"
                                            }
                                        } else {
                                            buttonClass += "bg-white border-gray-200 hover:border-purple-500 hover:bg-purple-50 text-gray-700"
                                        }

                                        return (
                                            <button
                                                key={index}
                                                onClick={() => handleAnswerClick(index)}
                                                disabled={isAnswered}
                                                className={buttonClass}
                                            >
                                                <span>{option}</span>
                                                {isAnswered && isCorrect && <CheckCircle className="w-5 h-5 text-green-500" />}
                                                {isAnswered && isSelected && !isCorrect && <XCircle className="w-5 h-5 text-red-500" />}
                                            </button>
                                        )
                                    })}
                                </div>
                            </div>
                        </>
                    )}
                </div>
            </div>
        </div>
    )
}
