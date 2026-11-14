from collections import Counter
from fractions import Fraction
from itertools import combinations
from math import comb


def choose(top, bottom):
    return comb(top, bottom) if top >= bottom >= 0 else 0


def balanced_count(length, half_number):
    result = sum((Fraction(length, 2 * runs) * comb(half_number - 1, runs - 1) ** 2
        * choose(length // 2 - 4 * half_number + runs - 1, 2 * half_number - 1)
        for runs in range(1, half_number + 1)), Fraction())
    assert result.denominator == 1
    return result.numerator


def placements(length):
    yield ()
    for number in range(1, length // 5 + 1):
        for centres in combinations(range(length), number):
            gaps = [centres[index] - centres[index - 1] for index in range(1, number)]
            gaps.append(length + centres[0] - centres[-1])
            if min(gaps) >= 5:
                yield centres


def neighbours(state, length):
    result = []
    for centre in range(length):
        at = lambda offset: (state >> ((centre + offset) % length)) & 1
        if at(-2) or at(2):
            continue
        triple = (at(-1), at(0), at(1))
        if triple in ((1, 0, 1), (0, 1, 0)):
            result.append(state ^ sum(1 << ((centre + offset) % length) for offset in (-1, 0, 1)))
    return result


def bubble_state(centres, assignment, length):
    state = 0
    for index, centre in enumerate(centres):
        offsets = (-1, 1) if (assignment >> index) & 1 else (0,)
        for offset in offsets:
            state |= 1 << ((centre + offset) % length)
    return state


def staggered(state, length):
    return sum((-1 if index % 2 == 0 else 1) * (2 * ((state >> index) & 1) - 1)
        for index in range(length))


def rank(matrix):
    rows = [[Fraction(value) for value in row] for row in matrix]
    pivot = 0
    for column in range(len(rows[0]) if rows else 0):
        found = next((index for index in range(pivot, len(rows)) if rows[index][column]), None)
        if found is None:
            continue
        rows[pivot], rows[found] = rows[found], rows[pivot]
        divisor = rows[pivot][column]
        rows[pivot] = [value / divisor for value in rows[pivot]]
        for index in range(pivot + 1, len(rows)):
            multiplier = rows[index][column]
            if multiplier:
                rows[index] = [value - multiplier * base for value, base in zip(rows[index], rows[pivot])]
        pivot += 1
        if pivot == len(rows):
            break
    return pivot


def check():
    rows = {}
    for length in range(6, 25, 2):
        balanced = Counter()
        for centres in placements(length):
            if centres and sum(centre % 2 == 0 for centre in centres) * 2 == len(centres):
                balanced[len(centres) // 2] += 1
        for half_number in range(1, length // 10 + 1):
            assert balanced[half_number] == balanced_count(length, half_number), (length, half_number)
        rows[length] = 1 + sum(value * comb(2 * half_number, half_number) for half_number, value in balanced.items())
    assert [rows[length] for length in (16, 18, 20)] == [65, 91, 151]
    for half_number in range(1, 5):
        number = 2 * half_number
        zero_weight = [mask for mask in range(1 << number) if mask.bit_count() == half_number]
        one_weight = [mask for mask in range(1 << number) if mask.bit_count() == half_number + 1]
        matrix = [[int((upper & lower) == lower) for lower in zero_weight] for upper in one_weight]
        actual = len(zero_weight) - rank(matrix)
        assert actual == comb(number, half_number) // (half_number + 1)
    length = 14
    first = {(1 << shift) | (1 << ((shift + 3) % length)) for shift in range(length)}
    second = {(1 << shift) | (1 << ((shift + 2) % length)) | (1 << ((shift + 4) % length)) for shift in range(length)}
    support = first | second
    assert len(first) == len(second) == length and len(support) == 2 * length
    image = Counter(target for state in support for target in neighbours(state, length))
    assert image == Counter({state: 2 for state in support})
    bubble_support = {bubble_state(centres, assignment, length)
        for centres in placements(length) for assignment in range(1 << len(centres))}
    assert support.isdisjoint(bubble_support)
    length = 48
    centres = tuple(range(0, length, 6))
    states = {assignment: bubble_state(centres, assignment, length) for assignment in range(256)}
    assert len(set(states.values())) == 256
    for assignment, state in states.items():
        assert Counter(neighbours(state, length)) == Counter(states[assignment ^ (1 << index)] for index in range(8))
        assert staggered(state, length) == 6 * assignment.bit_count() - 16
    single_bubble = bubble_state((0,), 1, 10)
    assert staggered(single_bubble, 10) == 4
    return {'balanced_bubble_zero_modes': rows,
        'simultaneous_kernel_exact_ranks': 'n=2,4,6,8 agree with Catalan numbers',
        'spectral_exhaustion_counterexample': {'L': 14, 'E': 2, 'bubble_eigenstates': 35,
            'extra_eigenvector_support_size': len(support), 'full_spectrum_multiplicity_lower_bound': 36},
        'imbalanced_zero_modes': {'L': 48, 'centres_1_based': [centre + 1 for centre in centres],
            'delta': '2/sqrt(7)', 'multiplicity_in_selected_fragment': comb(8, 3),
            'physical_basis_states_checked': 256, 'H3_transitions_checked': 2048},
        'single_bubble_staggered_at_t_zero': {'L': 10, 'centre_1_based': 1, 'actual': 4, 'printed_eq_7_4': 3}}


if __name__ == '__main__':
    import json
    print(json.dumps(check(), indent=2, sort_keys=True))
