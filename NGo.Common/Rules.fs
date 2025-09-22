namespace NGo.Common

/// <summary>
/// How should points be awarded (or deducted) for prisoner captures?
/// </summary>
/// <remarks>
/// For normal 2-player matches, either <see cref="NoPoints"/> or <see cref="NegativeForDefender"/> are common. <br />
/// <see cref="NegativeForDefender"/>, <see cref="LargestAttacker"/>, <see cref="DistributeWeighted"/>, and <see cref="DistributeEvenly"/> are functionally equivalent for 2 player games.
/// </remarks>
type PrisonerPointDistribution =
    /// <summary>
    /// Captures are not worth points
    /// </summary>
    | NoPrisonerPoints
    /// <summary>
    /// Captured stones count as negatives to the defender
    /// </summary>
    | NegativeForDefender
    /// <summary>
    /// The player blocking the most liberties gets all points for captured prisoners
    /// </summary>
    | LargestAttacker
    /// <summary>
    /// Players are distributed points proportionally to number of liberties blocked
    /// </summary>
    | DistributeWeighted
    /// <summary>
    /// All players blocking at least 1 liberty split captured points evenly
    /// </summary>
    | DistributeEvenly

type SimoBounceRules =
    | BothPlayersBounce
    | LargePlaysSmallBounces
    | LargePlaysSmallIsCaptured
    
/// <summary>
/// How should ko restrictions be handled?
/// </summary>
type KoRules =
    /// <summary>
    /// No ko restrictions: Players may freely repeat board states
    /// </summary>
    | NoKo
    /// <summary>
    /// A player may not immediately undo another players move (one turn ko). <br />
    /// In 3+ player games, "last turn" includes all moves since the current players previous move <br />
    /// </summary>
    | LastStateOnly
    /// <summary>
    /// A player may not make a move that results in a board state ever seen previously
    /// </summary>
    | AnyPreviousState

type GameRules = {
    playerCount: int
    prisonerPoints: PrisonerPointDistribution
    simultaneous: SimoBounceRules Option
    ko: KoRules
    boardSize: int
    komi: Map<Stone, float32>
}

module GameRules =
    let japaneseRules boardSize = {
        playerCount = 2
        prisonerPoints = LargestAttacker
        simultaneous = None
        ko = AnyPreviousState
        boardSize = boardSize
        komi = Map.ofList [ Stone.white, 7.5f ]
    }
    
    let chineseRules boardSize = {
        playerCount = 2
        prisonerPoints = NoPrisonerPoints
        simultaneous = None
        ko = AnyPreviousState
        boardSize = boardSize
        komi = Map.ofList [ Stone.white, 7.5f ]
    }
    
    let simpleSequentialRules boardSize playerCount = {
        playerCount = playerCount
        prisonerPoints = NegativeForDefender
        simultaneous = None
        ko = AnyPreviousState
        boardSize = boardSize
        komi = Map.empty
    }
    
    let komiSequentialRules boardSize playerCount = {
        playerCount = playerCount
        prisonerPoints = NegativeForDefender
        simultaneous = None
        ko = AnyPreviousState
        boardSize = boardSize
        komi = [1..playerCount-1] |> List.map(fun i -> Stone i, 7.5f * float32 i) |> Map.ofList
    }
    
    let simpleSimoRules boardSize playerCount = {
        playerCount = playerCount
        prisonerPoints = NegativeForDefender
        simultaneous = Some BothPlayersBounce
        ko = NoKo
        boardSize = boardSize
        komi = Map.empty
    }
    
    let aggroSimoRules boardSize playerCount = {
        playerCount = playerCount
        prisonerPoints = DistributeWeighted
        simultaneous = Some LargePlaysSmallBounces
        ko = NoKo
        boardSize = boardSize
        komi = Map.empty
    }
    
    let veryAggroSimoRules boardSize playerCount = {
        playerCount = playerCount
        prisonerPoints = LargestAttacker
        simultaneous = Some LargePlaysSmallIsCaptured
        ko = NoKo
        boardSize = boardSize
        komi = Map.empty
    }