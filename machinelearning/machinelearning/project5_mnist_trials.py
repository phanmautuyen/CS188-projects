"""Controlled architecture and hyperparameter comparison for CS188 Q3."""
import csv
from pathlib import Path
import sys
from time import perf_counter

import numpy as np
import torch
from torch import nn

CONFIGS = [
    ("A", (256, 128), 0.001, 128),
    ("B", (64,), 0.001, 128),
    ("C", (256, 128), 0.00001, 128),
    ("D", (256, 128), 0.001, 512),
    ("E", (64, 32), 0.001, 128),
]
SEED = 188
EPOCHS = 12
torch.set_num_threads(1)


def run(hidden_sizes, lr, batch_size, train_x, train_y, dev_x, dev_y):
    torch.manual_seed(SEED)
    shuffle = torch.Generator().manual_seed(SEED)
    sizes = (784, *hidden_sizes, 10)
    layers = []
    for index, (inputs, outputs) in enumerate(zip(sizes, sizes[1:])):
        layers.append(nn.Linear(inputs, outputs))
        if index < len(hidden_sizes):
            layers.append(nn.ReLU())
    model = nn.Sequential(*layers)
    optimizer = torch.optim.Adam(model.parameters(), lr=lr)
    start = perf_counter()
    for _ in range(EPOCHS):
        batches = torch.randperm(len(train_x), generator=shuffle).split(batch_size)
        for indices in batches:
            optimizer.zero_grad()
            loss = nn.functional.cross_entropy(model(train_x[indices]), train_y[indices])
            loss.backward()
            optimizer.step()
    with torch.inference_mode():
        logits = model(dev_x)
        correct = (logits.argmax(dim=1) == dev_y).sum().item()
        loss = nn.functional.cross_entropy(logits, dev_y).item()
    return correct, loss, perf_counter() - start


def main():
    mnist_path = Path(__file__).parent / "data" / "mnist.npz"
    with np.load(mnist_path) as data:
        train_x = torch.from_numpy(data["train_images"]).float().reshape(-1, 784)
        train_y = torch.from_numpy(data["train_labels"]).long()
        dev_x = torch.from_numpy(data["test_images"][::2]).float().reshape(-1, 784)
        dev_y = torch.from_numpy(data["test_labels"][::2]).long()

    writer = csv.writer(sys.stdout)
    writer.writerow(("id", "hidden_sizes", "learning_rate", "batch_size", "epochs",
                     "seed", "dev_correct", "dev_total", "dev_accuracy_pct", "dev_loss", "seconds"))
    sys.stdout.flush()
    for name, hidden_sizes, lr, batch_size in CONFIGS:
        correct, loss, seconds = run(hidden_sizes, lr, batch_size, train_x, train_y, dev_x, dev_y)
        writer.writerow((name, "-".join(map(str, hidden_sizes)), lr, batch_size, EPOCHS,
                         SEED, correct, len(dev_y), f"{100 * correct / len(dev_y):.2f}",
                         f"{loss:.5f}", f"{seconds:.3f}"))
        sys.stdout.flush()


if __name__ == "__main__":
    main()
