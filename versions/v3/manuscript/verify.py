import argparse
from collections import Counter
import json
from math import comb
from pathlib import Path
from verify_siblings import check as check_siblings


def placement_count(length, number):
    numerator = length * comb(length - 4 * number - 1, number - 1)
    quotient, remainder = divmod(numerator, number)
    assert remainder == 0
    return quotient


def closed_counts(length):
    counts = Counter({0: 1})
    for number in range(1, length // 5 + 1):
        placements = placement_count(length, number)
        for positive in range(number + 1):
            counts[2 * positive - number] += placements * comb(number, positive)
    return counts


def enumerate_counts(length):
    counts = Counter()
    placements = Counter()
    limit = (1 << length) - 1
    for mask in range(1 << length):
        admissible = True
        for distance in range(1, 5):
            rotated = ((mask << distance) | (mask >> (length - distance))) & limit
            if mask & rotated:
                admissible = False
                break
        if not admissible:
            continue
        number = mask.bit_count()
        placements[number] += 1
        for labels in range(1 << number):
            counts[2 * labels.bit_count() - number] += 1
    return counts, placements


def check():
    examined_masks = 0
    admissible_placements = 0
    for length in range(5, 23):
        enumerated, placements = enumerate_counts(length)
        assert enumerated == closed_counts(length), length
        assert placements[0] == 1
        for number, value in placements.items():
            if number:
                assert value == placement_count(length, number)
        examined_masks += 1 << length
        admissible_placements += sum(placements.values())
    polynomials = [Counter({0: 5})] + [Counter({0: 1}) for _ in range(4)]
    for length in range(5, 301):
        polynomial = polynomials[length - 1].copy()
        for energy, value in polynomials[length - 5].items():
            polynomial[energy + 1] += value
            polynomial[energy - 1] += value
        assert polynomial == closed_counts(length), length
        assert all(polynomial[energy] == polynomial[-energy] for energy in polynomial)
        polynomials.append(polynomial)
    expected = {
        16: [113, 64, 56, 16],
        18: [163, 198, 81, 60],
        20: [251, 440, 130, 140, 5],
    }
    for length, row in expected.items():
        assert [closed_counts(length)[energy] for energy in range(len(row))] == row
    for quotient in range(1, 61):
        length = 5 * quotient
        counts = closed_counts(length)
        assert placement_count(length, quotient) == 5
        for positive in range(quotient + 1):
            assert counts[2 * positive - quotient] >= 5 * comb(quotient, positive)
    for half_packing in range(1, 31):
        counts = closed_counts(10 * half_packing)
        radius = half_packing // 4
        for offset in range(-radius, radius + 1):
            coefficient = comb(2 * half_packing, half_packing + offset)
            assert counts[2 * offset] >= 5 * coefficient
            assert counts[2 * offset + 1] >= 5 * coefficient
    edge_count = closed_counts(100)[18]
    assert edge_count == 46_868_350
    assert edge_count == placement_count(100, 18) + 5 * comb(20, 19)
    assert 7 * edge_count < 5 * 2**28
    return {
        'status': 'all exact checks agree',
        'sibling_checks': check_siblings(),
        'arithmetic': 'Python integers; exhaustive centre masks and label assignments',
        'exhaustive_lengths': {'minimum': 5, 'maximum': 22},
        'centre_masks_examined': examined_masks,
        'admissible_centre_sets': admissible_placements,
        'weighted_recurrence_lengths': {'minimum': 5, 'maximum': 300},
        'placement_division': 'exact at every coefficient with 5 <= L <= 300',
        'table_I_rows_E_ascending_from_zero': expected,
        'full_packing_bound_lengths': {'multiples_of': 5, 'minimum': 5, 'maximum': 300},
        'near_zero_even_and_odd_bounds': {'L': '10*m', 'm_minimum': 1, 'm_maximum': 30, 'offset': '|h| <= m/4'},
        'equation_3_7_counterexample': {
            'L': 100, 'n0': 20, 'n': 19, 'E': 18, 'bubble_count': edge_count,
            'rational_comparison': '7 * 46868350 < 5 * 2**28',
            'analytic_comparison': 'sqrt(1/(10*pi)) > 1/7 and exp(81/10) > 2**8',
        },
        'scope': 'Finite checks of the counting identities and counterexample; the all-length statements have written proofs in note.pdf.',
    }


def main():
    parser = argparse.ArgumentParser()
    parser.add_argument('--output', type=Path)
    args = parser.parse_args()
    encoded = json.dumps(check(), indent=2, sort_keys=True) + '\n'
    if args.output:
        args.output.write_text(encoded)
    print(encoded, end='')


if __name__ == '__main__':
    main()
