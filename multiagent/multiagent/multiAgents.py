# multiAgents.py
# --------------
# Licensing Information:  You are free to use or extend these projects for
# educational purposes provided that (1) you do not distribute or publish
# solutions, (2) you retain this notice, and (3) you provide clear
# attribution to UC Berkeley, including a link to http://ai.berkeley.edu.
# 
# Attribution Information: The Pacman AI projects were developed at UC Berkeley.
# The core projects and autograders were primarily created by John DeNero
# (denero@cs.berkeley.edu) and Dan Klein (klein@cs.berkeley.edu).
# Student side autograding was added by Brad Miller, Nick Hay, and
# Pieter Abbeel (pabbeel@cs.berkeley.edu).


from util import manhattanDistance
from game import Directions
import random, util

from game import Agent
from pacman import GameState

class ReflexAgent(Agent):
    """
    A reflex agent chooses an action at each choice point by examining
    its alternatives via a state evaluation function.

    The code below is provided as a guide.  You are welcome to change
    it in any way you see fit, so long as you don't touch our method
    headers.
    """


    def registerInitialState(self, state):
        self.visits = util.Counter()
        self.remaining = state.getNumFood()

    def getAction(self, gameState: GameState):
        """
        You do not need to change this method, but you're welcome to.

        getAction chooses among the best options according to the evaluation function.

        Just like in the previous project, getAction takes a GameState and returns
        some Directions.X for some X in the set {NORTH, SOUTH, WEST, EAST, STOP}
        """
        # Collect legal moves and successor states
        legalMoves = gameState.getLegalActions()

        remaining = gameState.getNumFood()
        if remaining != self.remaining:
            self.visits.clear()
            self.remaining = remaining
        self.visits[gameState.getPacmanPosition()] += 1

        # Choose one of the best actions
        scores = [self.evaluationFunction(gameState, action) for action in legalMoves]
        bestScore = max(scores)
        bestIndices = [index for index in range(len(scores)) if scores[index] == bestScore]
        chosenIndex = random.choice(bestIndices) # Pick randomly among the best

        "Add more of your code here if you want to"

        return legalMoves[chosenIndex]

    def evaluationFunction(self, currentGameState: GameState, action):
        """
        Design a better evaluation function here.

        The evaluation function takes in the current and proposed successor
        GameStates (pacman.py) and returns a number, where higher numbers are better.

        The code below extracts some useful information from the state, like the
        remaining food (newFood) and Pacman position after moving (newPos).
        newScaredTimes holds the number of moves that each ghost will remain
        scared because of Pacman having eaten a power pellet.

        Print out these variables to see what you're getting, then combine them
        to create a masterful evaluation function.
        """
        # Useful information you can extract from a GameState (pacman.py)
        successorGameState = currentGameState.generatePacmanSuccessor(action)
        position = successorGameState.getPacmanPosition()
        revisitPenalty = self.visits[position] if hasattr(self, 'visits') else 0
        stopPenalty = 2 if action == Directions.STOP else 0
        score = betterEvaluationFunction(successorGameState)
        for ghost in successorGameState.getGhostStates():
            distance = manhattanDistance(position, ghost.getPosition())
            if ghost.scaredTimer > distance + 2:
                score += 59 / (distance + 1)
        return score - revisitPenalty - stopPenalty


def scoreEvaluationFunction(currentGameState: GameState):
    """
    This default evaluation function just returns the score of the state.
    The score is the same one displayed in the Pacman GUI.

    This evaluation function is meant for use with adversarial search agents
    (not reflex agents).
    """
    return currentGameState.getScore()

class MultiAgentSearchAgent(Agent):
    """
    This class provides some common elements to all of your
    multi-agent searchers.  Any methods defined here will be available
    to the MinimaxPacmanAgent, AlphaBetaPacmanAgent & ExpectimaxPacmanAgent.

    You *do not* need to make any changes here, but you can if you want to
    add functionality to all your adversarial search agents.  Please do not
    remove anything, however.

    Note: this is an abstract class: one that should not be instantiated.  It's
    only partially specified, and designed to be extended.  Agent (game.py)
    is another abstract class.
    """

    def __init__(self, evalFn = 'scoreEvaluationFunction', depth = '2'):
        self.index = 0 # Pacman is always agent index 0
        self.evaluationFunction = util.lookup(evalFn, globals())
        self.depth = int(depth)

    def _treeAction(self, gameState, mode):
        agentCount = gameState.getNumAgents()
        trackVisits = (mode == 'expectimax' and self.evaluationFunction is betterEvaluationFunction
                       and hasattr(self, 'visits'))
        if trackVisits:
            remaining = gameState.getNumFood()
            if remaining != self.remaining:
                self.visits.clear()
                self.remaining = remaining
            self.visits[gameState.getPacmanPosition()] += 1

        def visit(state, agent, depth, alpha, beta):
            actions = state.getLegalActions(agent) if depth < self.depth else []
            if not actions or state.isWin() or state.isLose():
                return self.evaluationFunction(state), Directions.STOP

            nextAgent = (agent + 1) % agentCount
            nextDepth = depth + (nextAgent == 0)
            if agent and mode == 'expectimax':
                total = sum(visit(state.generateSuccessor(agent, action),
                                  nextAgent, nextDepth, alpha, beta)[0]
                            for action in actions)
                return total / len(actions), actions[0]

            maximizing = agent == 0
            best, chosen = (float('-inf') if maximizing else float('inf')), actions[0]
            for action in actions:
                successor = state.generateSuccessor(agent, action)
                value, _ = visit(successor, nextAgent, nextDepth, alpha, beta)
                if trackVisits and depth == 0 and agent == 0:
                    value -= 1.5 * self.visits[successor.getPacmanPosition()]
                if (maximizing and value > best) or (not maximizing and value < best):
                    best, chosen = value, action
                if mode == 'alphabeta':
                    if maximizing:
                        if best > beta:
                            break
                        alpha = max(alpha, best)
                    else:
                        if best < alpha:
                            break
                        beta = min(beta, best)
            return best, chosen

        return visit(gameState, 0, 0, float('-inf'), float('inf'))[1]


class MinimaxAgent(MultiAgentSearchAgent):
    """
    Your minimax agent (question 2)
    """

    def getAction(self, gameState: GameState):
        """
        Returns the minimax action from the current gameState using self.depth
        and self.evaluationFunction.

        Here are some method calls that might be useful when implementing minimax.

        gameState.getLegalActions(agentIndex):
        Returns a list of legal actions for an agent
        agentIndex=0 means Pacman, ghosts are >= 1

        gameState.generateSuccessor(agentIndex, action):
        Returns the successor game state after an agent takes an action

        gameState.getNumAgents():
        Returns the total number of agents in the game

        gameState.isWin():
        Returns whether or not the game state is a winning state

        gameState.isLose():
        Returns whether or not the game state is a losing state
        """
        return self._treeAction(gameState, 'minimax')

class AlphaBetaAgent(MultiAgentSearchAgent):
    """
    Your minimax agent with alpha-beta pruning (question 3)
    """

    def getAction(self, gameState: GameState):
        """
        Returns the minimax action using self.depth and self.evaluationFunction
        """
        return self._treeAction(gameState, 'alphabeta')

class ExpectimaxAgent(MultiAgentSearchAgent):
    """
      Your expectimax agent (question 4)
    """

    def getAction(self, gameState: GameState):
        """
        Returns the expectimax action using self.depth and self.evaluationFunction

        All ghosts should be modeled as choosing uniformly at random from their
        legal moves.
        """
        return self._treeAction(gameState, 'expectimax')

    def registerInitialState(self, state):
        self.visits = util.Counter()
        self.remaining = state.getNumFood()

def betterEvaluationFunction(currentGameState: GameState):
    """
    Your extreme ghost-hunting, pellet-nabbing, food-gobbling, unstoppable
    evaluation function (question 5).

    DESCRIPTION: <write something here so we know what you did>
    """
    state = currentGameState
    if state.isWin() or state.isLose():
        return state.getScore()
    position = state.getPacmanPosition()
    food = state.getFood().asList()
    capsules = state.getCapsules()
    score = state.getScore() - 4 * len(food) - 12 * len(capsules)
    if food:
        score -= 2 * _closestFoodDistance(position, currentGameState)
    for ghost in state.getGhostStates():
        distance = manhattanDistance(position, ghost.getPosition())
        if ghost.scaredTimer > distance:
            score += 55 / (distance + 1)
        elif not ghost.scaredTimer:
            score -= 24 / max(distance, 0.5) ** 2
    return score

# Abbreviation
def _closestFoodDistance(position, state):
    food = state.getFood()
    walls = state.getWalls()
    queue = util.Queue()
    queue.push((position, 0))
    seen = {position}
    while not queue.isEmpty():
        (x, y), distance = queue.pop()
        if food[x][y]:
            return distance
        for dx, dy in ((0, 1), (0, -1), (1, 0), (-1, 0)):
            cell = (x + dx, y + dy)
            if cell not in seen and not walls[cell[0]][cell[1]]:
                seen.add(cell)
                queue.push((cell, distance + 1))
    return 0


better = betterEvaluationFunction
