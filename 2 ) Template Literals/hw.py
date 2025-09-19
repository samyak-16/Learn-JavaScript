import gc

a = 5
b = 10

# Enable garbage collection
gc.collect()

# Get all objects tracked by the garbage collector
for obj in gc.get_objects():
    if id(obj) == id(a):
        print(f"Object at memory location of 'a': {obj}")
    if id(obj) == id(b):
        print(f"Object at memory location of 'b': {obj}")
