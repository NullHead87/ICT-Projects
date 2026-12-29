# Task 1  
```  
#!/bin/bash

ping_once() {
    ping -c 1 -W 1 "$1" >/dev/null 2>&1
    return $?
}

read -p "Anna URL tai IP: " target

ping_once "$target"
rc=$?

if [ $rc -eq 0 ]; then
    echo "Ping onnistui: $target"
else
    echo "Ping epäonnistui: $target"
fi

exit $rc

```  
# Task 2  
```  
#!/bin/bash

for i in {1..3}
do
    n=$RANDOM
    echo "$n"
    logger -p user.info "Random number: $n"
done

```  
# Task 3  
```  
#!/bin/bash

read -p "Anna asennettavan paketin nimi: " pkg

if sudo apt-get install -y "$pkg"; then
    echo "Paketin '$pkg' asennus onnistui."
    exit 0
else
    echo "Paketin '$pkg' asennus epäonnistui."
    exit 111
fi

```  
# Task 4  
```  
#!/bin/bash

network_information() {
    local ip host
    ip=$(hostname -I)
    host=$(hostname)
    echo "ip address: $ip"
    echo "hostname: $host"
    logger -t network-information "ip address: $ip"
    logger -t network-information "hostname: $host"
}

network_information

```  
# Task 5  
```  
#!/bin/bash
set -x

mk_folder() {
    read -p "Anna uuden kansion polku: " FOLDER
    mkdir -p "$FOLDER"
}

download_image() {
    local url="https://upload.wikimedia.org/wikipedia/commons/3/3c/TuxFlat.png"
    wget -O "$FOLDER/linux-tux.png" "$url"
}

change_perm() {
    chmod 700 "$FOLDER"
    chmod 700 "$FOLDER/linux-tux.png"
}

mk_folder
download_image
change_perm

```  

