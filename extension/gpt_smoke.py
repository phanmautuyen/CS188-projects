"""Train and sample the optional character GPT on a short example."""
from pathlib import Path
import sys

import torch
from torch.utils.data import DataLoader

sys.path.insert(0, str(Path(__file__).resolve().parents[1] / "machinelearning" / "machinelearning"))
from chargpt import CharDataset, Character_GPT


def main():
    torch.manual_seed(188)
    data = CharDataset("a rover maps the terrain and finds a safe route. " * 8)
    model = Character_GPT(data.block_size, n_embd=24, n_layer=2, vocab_size=data.vocab_size)
    optimizer = torch.optim.Adam(model.parameters(), lr=0.003)
    x, y = next(iter(DataLoader(data, batch_size=64)))
    initial_loss = model.get_loss(x, y).item()
    for _ in range(100):
        optimizer.zero_grad()
        loss = model.get_loss(x, y)
        loss.backward()
        optimizer.step()
    prompt = torch.tensor([[data.char2index[char] for char in "a rover"]])
    result = model.generate(prompt, 32)
    assert result.size(1) == 39 and loss.item() < initial_loss
    print(f"Loss: {initial_loss:.4f} -> {loss.item():.4f}")
    print("".join(data.index2char[char.item()] for char in result[0]))


if __name__ == "__main__":
    main()
